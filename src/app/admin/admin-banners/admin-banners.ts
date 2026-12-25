import { HttpErrorResponse } from '@angular/common/http';
import { Component, OnDestroy, OnInit, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { Observable, finalize, of, switchMap } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminBanner, BannerInput } from '../../models/admin-banner.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminBannerService } from '../../services/admin-banner.service';
import { apiErrorMessage } from '../../utils/api-error';
import { SHOP_UTC_OFFSET, toShopInput } from '../../utils/shop-time';
import { showToast } from '../../utils/toast';
import { FORM_ERRORS } from '../../directives/field-error.directive';

import { recordStatusTone } from '../../utils/status-tone';
import { FormProblems } from '../../ui/form-problems/form-problems';
import { FormFocus } from '../../utils/form-focus';
// The picture rules (the server checks them again)
export const BANNER_MIN_WIDTH = 1200;
export const BANNER_MAX_BYTES = 4 * 1024 * 1024;
const BANNER_TYPES = ['image/jpeg', 'image/png', 'image/webp'];

// A shop page: starts with ONE "/" ("//site" and "/\site" open other sites), no spaces
export const SHOP_LINK = /^\/(?![/\\])[\x21-\x7E]*$/;

// Admin page: the banners of the home page carousel (needs promotions.manage)
@Component({
  selector: 'app-admin-banners',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [FormProblems, ReactiveFormsModule, FORM_ERRORS, LocalDatePipe, TranslocoPipe],
  templateUrl: './admin-banners.html',
  styleUrl: './admin-banners.css',
})
export class AdminBanners implements OnInit, OnDestroy {
  // The colour of a status chip
  readonly statusTone = recordStatusTone;

  private fb = inject(FormBuilder);
  private bannerService = inject(AdminBannerService);

  readonly shopOffset = SHOP_UTC_OFFSET; // the list shows times in Phnom Penh time
  readonly minWidth = BANNER_MIN_WIDTH;

  banners = signal<AdminBanner[]>([]);
  maxActive = signal(5);
  activeCount = signal(0);
  loading = signal(true);
  errorMessage = signal('');
  busy = signal(false); // a switch, move or delete is running

  // The create / edit form
  formOpen = signal(false);
  editing = signal<AdminBanner | null>(null); // null = a new banner
  saving = signal(false);
  submitted = signal(false);
  formError = signal('');

  // The picture chosen in the form (checked here first) and its preview
  image = signal<File | null>(null);
  imageError = signal('');
  preview = signal<string | null>(null);
  readonly shownPicture = computed(() => this.preview() ?? this.editing()?.image_url ?? null);

  form = this.fb.nonNullable.group({
    title: ['', Validators.maxLength(120)], // optional: a banner can be only a picture
    title_km: ['', Validators.maxLength(120)],
    subtitle: ['', Validators.maxLength(255)],
    subtitle_km: ['', Validators.maxLength(255)],
    button_text: ['', Validators.maxLength(40)],
    button_text_km: ['', Validators.maxLength(40)],
    link_url: ['', [Validators.maxLength(255), Validators.pattern(SHOP_LINK)]],
    starts_at: [''], // datetime-local text, Phnom Penh time
    ends_at: [''],
    is_active: [true],
  });

  ngOnInit(): void {
    this.load();
  }

  ngOnDestroy(): void {
    this.setPreview(null);
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set('');
    this.bannerService
      .list()
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (list) => this.showList(list.data, list.meta),
        error: (err) => this.errorMessage.set(apiErrorMessage(err)),
      });
  }

  private showList(banners: AdminBanner[], meta: { max_active: number; active_count: number }): void {
    this.banners.set(banners);
    this.maxActive.set(meta.max_active);
    this.activeCount.set(meta.active_count);
  }

  // ---- The form ----

  // Moves the keyboard focus into the form when it opens, and back to its button when it closes
  private formFocus = new FormFocus();

  openForm(banner?: AdminBanner): void {
    this.editing.set(banner ?? null);
    this.submitted.set(false);
    this.formError.set('');
    this.image.set(null);
    this.imageError.set('');
    this.setPreview(null);
    this.form.reset({
      title: banner?.title ?? '',
      title_km: banner?.title_km ?? '',
      subtitle: banner?.subtitle ?? '',
      subtitle_km: banner?.subtitle_km ?? '',
      button_text: banner?.button_text ?? '',
      button_text_km: banner?.button_text_km ?? '',
      link_url: banner?.link_url ?? '',
      starts_at: toShopInput(banner?.starts_at ?? null),
      ends_at: toShopInput(banner?.ends_at ?? null),
      // A new banner is switched on, unless 5 are on already
      is_active: banner ? banner.is_active : this.activeCount() < this.maxActive(),
    });
    this.formOpen.set(true);
    this.formFocus.opened('form h2', '.heading-action'); // "New" is drawn again after closing
  }

  cancelForm(): void {
    this.formOpen.set(false);
    this.formFocus.closed();
    this.setPreview(null);
  }

  // A picture was chosen: check type, size and width before showing it
  async onImagePicked(event: Event): Promise<void> {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0] ?? null;
    this.image.set(null);
    this.imageError.set('');
    this.setPreview(null);
    if (!file) {
      return;
    }

    const error = await checkBannerImage(file);
    if (error) {
      this.imageError.set(error);
      input.value = ''; // so the same file can be picked again after fixing it
      return;
    }
    this.image.set(file);
    this.setPreview(URL.createObjectURL(file));
  }

  save(): void {
    this.submitted.set(true);
    this.formError.set('');
    const editing = this.editing();

    if (!editing && !this.image() && !this.imageError()) {
      this.imageError.set(translate('admin.banners.pictureRequired'));
    }
    if (this.form.invalid || this.imageError()) {
      this.form.markAllAsTouched();
      return;
    }

    const input: BannerInput = this.form.getRawValue();
    for (const key of Object.keys(input) as (keyof BannerInput)[]) {
      if (typeof input[key] === 'string') {
        (input[key] as string) = (input[key] as string).trim();
      }
    }
    // Quick checks for a fast answer (the server checks everything again)
    if (input.button_text && !input.link_url) {
      this.formError.set(translate('admin.banners.buttonNeedsLink'));
      return;
    }
    if (input.starts_at && input.ends_at && input.ends_at <= input.starts_at) {
      this.formError.set(translate('admin.banners.endAfterStart'));
      return;
    }

    const image = this.image();
    const request: Observable<AdminBanner> = editing
      ? this.bannerService
          .update(editing.id, input)
          // A new picture goes up after the fields are saved
          .pipe(switchMap((saved) => (image ? this.bannerService.changeImage(saved.id, image) : of(saved))))
      : this.bannerService.create(input, image!);

    this.saving.set(true);
    request.pipe(finalize(() => this.saving.set(false))).subscribe({
      next: () => {
        showToast('success', translate(editing ? 'admin.banners.updated' : 'admin.banners.created'));
        this.cancelForm();
        this.load();
      },
      error: (err) => {
        this.formError.set(validationMessages(err));
        if (editing) {
          this.load(); // the fields may be saved even if the picture was refused
        }
      },
    });
  }

  // The message under a field (our own checks)
  errorFor(name: keyof BannerInput): string {
    const control = this.form.controls[name];
    if (!(control.touched || this.submitted()) || !control.errors) {
      return '';
    }
    if (control.errors['required']) return translate('admin.common.required');
    if (control.errors['maxlength']) return translate('admin.common.tooLong');
    if (control.errors['pattern']) return translate('admin.banners.linkRule');
    return translate('admin.common.checkValue');
  }

  // ---- The list ----

  toggleActive(banner: AdminBanner): void {
    this.run(this.bannerService.update(banner.id, { is_active: !banner.is_active }), () =>
      showToast('success', translate(banner.is_active ? 'admin.banners.switchedOff' : 'admin.banners.switchedOn')),
    );
  }

  // Swap the banner with its neighbour (step -1 = up, 1 = down), then save the whole order
  move(index: number, step: -1 | 1): void {
    const ids = this.banners().map((banner) => banner.id);
    const target = index + step;
    if (target < 0 || target >= ids.length) {
      return;
    }
    [ids[index], ids[target]] = [ids[target], ids[index]];

    this.busy.set(true);
    this.bannerService
      .reorder(ids)
      .pipe(finalize(() => this.busy.set(false)))
      .subscribe({
        next: (list) => this.showList(list.data, list.meta),
        error: (err) => {
          showToast('error', apiErrorMessage(err));
          this.load();
        },
      });
  }

  // How the page names a banner: its title (English, else Khmer), or "Banner #5" when it has none
  nameOf(banner: AdminBanner): string {
    return banner.title || banner.title_km || translate('admin.banners.unnamed', { id: banner.id });
  }

  deleteBanner(banner: AdminBanner): void {
    Swal.fire({
      titleText: translate('admin.banners.deleteTitle', { name: this.nameOf(banner) }),
      text: translate('admin.banners.deleteText'),
      icon: 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: 'swal2-danger' },
      confirmButtonText: translate('admin.common.deleteConfirm'),
      cancelButtonText: translate('common.cancel'),
    }).then((result) => {
      if (result.isConfirmed) {
        this.run(this.bannerService.remove(banner.id), () => showToast('success', translate('admin.banners.deleted')));
      }
    });
  }

  // Runs one change from the list, then reloads it (e.g. the 6th active banner is refused)
  private run<T>(request: Observable<T>, done: () => void): void {
    this.busy.set(true);
    request.pipe(finalize(() => this.busy.set(false))).subscribe({
      next: () => {
        done();
        this.load();
      },
      error: (err) => showToast('error', apiErrorMessage(err)),
    });
  }

  private setPreview(url: string | null): void {
    const old = this.preview();
    if (old) {
      URL.revokeObjectURL(old); // free the memory of the old preview
    }
    this.preview.set(url);
  }
}

// '' when the picture is fine, otherwise the message to show
export async function checkBannerImage(file: File): Promise<string> {
  if (!BANNER_TYPES.includes(file.type)) {
    return translate('admin.banners.pictureType');
  }
  if (file.size > BANNER_MAX_BYTES) {
    return translate('admin.banners.pictureSize');
  }
  try {
    const bitmap = await createImageBitmap(file);
    const width = bitmap.width;
    bitmap.close();
    return width < BANNER_MIN_WIDTH ? translate('admin.banners.pictureWidth', { width: BANNER_MIN_WIDTH }) : '';
  } catch {
    return translate('admin.banners.pictureType'); // not a real picture
  }
}

// The 422 field messages of the server in one line, or the general error text
function validationMessages(err: unknown): string {
  if (err instanceof HttpErrorResponse && err.status === 422 && err.error?.errors) {
    return (Object.values(err.error.errors) as string[][]).flat().join(' ');
  }
  return apiErrorMessage(err);
}
