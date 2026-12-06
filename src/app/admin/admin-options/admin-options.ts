import { Component, inject, signal } from '@angular/core';
import Swal from 'sweetalert2';
import {
  AttributeValueItem,
  ProductAttribute,
} from '../../models/admin-variant.model';
import { AdminVariantService } from '../../services/admin-variant.service';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

// What the two-field prompt returns
interface TwoTexts {
  first: string;
  second: string;
}

@Component({
  selector: 'app-admin-options',
  imports: [],
  templateUrl: './admin-options.html',
  styleUrl: './admin-options.css',
})
export class AdminOptions {
  private variantService = inject(AdminVariantService);

  // Signals: the template updates automatically when they change
  attributes = signal<ProductAttribute[]>([]);
  loading = signal(true);
  errorMessage = signal('');
  busy = signal(false);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.errorMessage.set('');

    this.variantService.listAttributes().subscribe({
      next: (attributes) => {
        this.attributes.set(attributes);
        this.loading.set(false);
      },
      error: (err) => {
        this.errorMessage.set(apiErrorMessage(err));
        this.loading.set(false);
      },
    });
  }

  // ---- Option types (Size, Color...) ----

  async addAttribute(): Promise<void> {
    const texts = await this.askTwoTexts(
      'New option type',
      'Name (for example Size)',
      'Khmer name (optional)',
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.createAttribute({
        name: texts.first,
        name_km: texts.second || null,
      }),
      'Option type created',
    );
  }

  async editAttribute(attribute: ProductAttribute): Promise<void> {
    const texts = await this.askTwoTexts(
      'Rename option type',
      'Name',
      'Khmer name (optional)',
      attribute.name,
      attribute.name_km ?? '',
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.updateAttribute(attribute.id, {
        name: texts.first,
        name_km: texts.second || null,
      }),
      'Option type updated',
    );
  }

  deleteAttribute(attribute: ProductAttribute): void {
    Swal.fire({
      title: `Delete "${attribute.name}"?`,
      text: 'Its values are deleted too. This is refused while a variant uses one of them.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it',
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(
          this.variantService.deleteAttribute(attribute.id),
          'Option type deleted',
        );
      }
    });
  }

  // ---- Values (S, M, L / Black, White...) ----

  async addValue(attribute: ProductAttribute): Promise<void> {
    const texts = await this.askTwoTexts(
      `New value for ${attribute.name}`,
      'Value (for example M)',
      'Khmer name (optional)',
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.createValue(attribute.id, {
        value: texts.first,
        value_km: texts.second || null,
      }),
      'Value added',
    );
  }

  async editValue(
    attribute: ProductAttribute,
    value: AttributeValueItem,
  ): Promise<void> {
    const texts = await this.askTwoTexts(
      `Edit value of ${attribute.name}`,
      'Value',
      'Khmer name (optional)',
      value.value,
      value.value_km ?? '',
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.updateValue(attribute.id, value.id, {
        value: texts.first,
        value_km: texts.second || null,
      }),
      'Value updated',
    );
  }

  deleteValue(attribute: ProductAttribute, value: AttributeValueItem): void {
    Swal.fire({
      title: `Delete "${value.value}"?`,
      text: 'This is refused while a variant uses it.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonColor: '#d33',
      confirmButtonText: 'Yes, delete it',
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(
          this.variantService.deleteValue(attribute.id, value.id),
          'Value deleted',
        );
      }
    });
  }

  // ---- Helpers ----

  // Send a change, then show the result and reload the list
  private run(
    request: import('rxjs').Observable<unknown>,
    successText: string,
  ): void {
    if (this.busy()) {
      return;
    }

    this.busy.set(true);
    request.subscribe({
      next: () => {
        this.busy.set(false);
        showToast('success', successText);
        this.load();
      },
      error: (err) => {
        this.busy.set(false);
        // For example: "This value is used by 2 variant(s). Delete or change those variants first."
        showToast('error', apiErrorMessage(err));
      },
    });
  }

  // A pop-up with two text boxes. The first one is required.
  private async askTwoTexts(
    title: string,
    firstLabel: string,
    secondLabel: string,
    first = '',
    second = '',
  ): Promise<TwoTexts | null> {
    const result = await Swal.fire({
      title,
      html:
        `<input id="opt-first" class="swal2-input" placeholder="${firstLabel}" maxlength="100">` +
        `<input id="opt-second" class="swal2-input" placeholder="${secondLabel}" maxlength="100">`,
      showCancelButton: true,
      confirmButtonText: 'Save',
      // The old values are put in with code (not typed into the HTML), so odd characters are safe
      didOpen: () => {
        (document.getElementById('opt-first') as HTMLInputElement).value =
          first;
        (document.getElementById('opt-second') as HTMLInputElement).value =
          second;
      },
      preConfirm: () => {
        const firstText = (
          document.getElementById('opt-first') as HTMLInputElement
        ).value.trim();
        const secondText = (
          document.getElementById('opt-second') as HTMLInputElement
        ).value.trim();

        if (!firstText) {
          Swal.showValidationMessage('The first field is required.');
          return false;
        }
        return { first: firstText, second: secondText };
      },
    });

    return result.isConfirmed ? (result.value as TwoTexts) : null;
  }
}
