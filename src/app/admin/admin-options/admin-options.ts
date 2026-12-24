import { Component, inject, signal } from '@angular/core';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import Swal from 'sweetalert2';
import {
  AttributeValueItem,
  ProductAttribute,
} from '../../models/admin-variant.model';
import { AdminVariantService } from '../../services/admin-variant.service';
import { showToast } from '../../utils/toast';
import { apiErrorMessage } from '../../utils/api-error';

import { PluralKeyPipe } from '../../pipes/plural-key.pipe';
import { fillRequiredMarks, showDialogError } from '../../utils/dialog-error';
// What the two-field prompt returns
interface TwoTexts {
  first: string;
  second: string;
}

@Component({
  selector: 'app-admin-options',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [PluralKeyPipe, TranslocoPipe],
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
      translate('admin.options.newType'),
      translate('admin.options.namePlaceholder'),
      translate('admin.options.khmerName'),
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.createAttribute({
        name: texts.first,
        name_km: texts.second || null,
      }),
      translate('admin.options.typeCreated'),
    );
  }

  async editAttribute(attribute: ProductAttribute): Promise<void> {
    const texts = await this.askTwoTexts(
      translate('admin.options.renameType'),
      translate('admin.common.name'),
      translate('admin.options.khmerName'),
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
      translate('admin.options.typeUpdated'),
    );
  }

  deleteAttribute(attribute: ProductAttribute): void {
    Swal.fire({
      titleText: translate('admin.flash.deleteTitle', { name: attribute.name }),
      text: translate('admin.options.deleteTypeText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(
          this.variantService.deleteAttribute(attribute.id),
          translate('admin.options.typeDeleted'),
        );
      }
    });
  }

  // ---- Values (S, M, L / Black, White...) ----

  async addValue(attribute: ProductAttribute): Promise<void> {
    const texts = await this.askTwoTexts(
      translate('admin.options.newValue', { name: attribute.name }),
      translate('admin.options.valuePlaceholder'),
      translate('admin.options.khmerName'),
    );
    if (!texts) {
      return;
    }

    this.run(
      this.variantService.createValue(attribute.id, {
        value: texts.first,
        value_km: texts.second || null,
      }),
      translate('admin.options.valueAdded'),
    );
  }

  async editValue(
    attribute: ProductAttribute,
    value: AttributeValueItem,
  ): Promise<void> {
    const texts = await this.askTwoTexts(
      translate('admin.options.editValue', { name: attribute.name }),
      translate('admin.options.value'),
      translate('admin.options.khmerName'),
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
      translate('admin.options.valueUpdated'),
    );
  }

  deleteValue(attribute: ProductAttribute, value: AttributeValueItem): void {
    Swal.fire({
      titleText: translate('admin.flash.deleteTitle', { name: value.value }),
      text: translate('admin.options.deleteValueText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(
          this.variantService.deleteValue(attribute.id, value.id),
          translate('admin.options.valueDeleted'),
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
      titleText: title,
      // Visible labels above the boxes (not only placeholders); the texts are put in by code
      html:
        `<label class="dialog-label" for="opt-first"><span id="opt-first-label"></span> <span class="field-req" data-required-mark></span></label>` +
        `<input id="opt-first" class="swal2-input" maxlength="100">` +
        `<label class="dialog-label" for="opt-second" id="opt-second-label"></label>` +
        `<input id="opt-second" class="swal2-input" maxlength="100">`,
      showCancelButton: true,
      confirmButtonText: translate('common.save'),
      cancelButtonText: translate('common.cancel'),
      // The old values are put in with code (not typed into the HTML), so odd characters are safe
      didOpen: () => {
        (document.getElementById('opt-first-label') as HTMLElement).textContent = firstLabel;
        (document.getElementById('opt-second-label') as HTMLElement).textContent = secondLabel;
        fillRequiredMarks();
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
          showDialogError(translate('admin.options.firstRequired'), 'opt-first');
          return false;
        }
        return { first: firstText, second: secondText };
      },
    });

    return result.isConfirmed ? (result.value as TwoTexts) : null;
  }
}
