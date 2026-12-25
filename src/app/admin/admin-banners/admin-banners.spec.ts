import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import Swal from 'sweetalert2';
import { settlePopups, startTranslations, waitUntil } from '../../../testing/popup-testing';
import { environment } from '../../../environments/environment';
import { AdminBanner } from '../../models/admin-banner.model';
import { toShopInput } from '../../utils/shop-time';
import { AdminBanners, SHOP_LINK, checkBannerImage } from './admin-banners';

const url = `${environment.apiUrl}/admin/banners`;

const banner = (id: number, extra: Partial<AdminBanner> = {}): AdminBanner => ({
  id,
  title: `Banner ${id}`,
  title_km: null,
  subtitle: null,
  subtitle_km: null,
  button_text: null,
  button_text_km: null,
  link_url: null,
  image_url: `http://localhost:8000/storage/banners/${id}/a.jpg`,
  sort_order: id,
  is_active: true,
  starts_at: null,
  ends_at: null,
  state: 'live',
  ...extra,
});

// A real picture of the given width, drawn on a canvas
function picture(width: number, type = 'image/png'): Promise<File> {
  const canvas = document.createElement('canvas');
  canvas.width = width;
  canvas.height = 500;
  return new Promise((resolve) =>
    canvas.toBlob((blob) => resolve(new File([blob!], 'banner.png', { type })), type),
  );
}

describe('The shop link and time rules', () => {
  it('accepts only links to a page of the shop', () => {
    for (const ok of ['/', '/product-page?category=phones', '/product/asus-g16']) {
      expect(SHOP_LINK.test(ok)).withContext(ok).toBeTrue();
    }
    for (const bad of ['https://evil.com', '//evil.com', '/\\evil.com', 'product-page', '/a b', 'javascript:alert(1)', '/café']) {
      expect(SHOP_LINK.test(bad)).withContext(bad).toBeFalse();
    }
  });

  it('shows saved UTC times in Phnom Penh time in the form', () => {
    expect(toShopInput('2026-12-20T02:00:00+00:00')).toBe('2026-12-20T09:00');
    expect(toShopInput('2026-12-31T20:30:00+00:00')).toBe('2027-01-01T03:30');
    expect(toShopInput(null)).toBe('');
  });
});

describe('The banner picture check', () => {
  it('checks the picture: type, size and width', async () => {
    TestBed.configureTestingModule({ imports: [translocoTesting()] });
    startTranslations();
    expect(await checkBannerImage(await picture(1199))).toBe('The picture must be at least 1200 pixels wide.');
    expect(await checkBannerImage(await picture(1200))).toBe('');
    expect(await checkBannerImage(new File(['x'], 'a.gif', { type: 'image/gif' }))).toBe('Choose a JPG, PNG or WebP picture.');
    expect(await checkBannerImage(new File([new Uint8Array(4 * 1024 * 1024 + 1)], 'a.png', { type: 'image/png' }))).toBe(
      'The picture is larger than 4 MB.',
    );
    expect(await checkBannerImage(new File(['not a picture'], 'a.png', { type: 'image/png' }))).toBe('Choose a JPG, PNG or WebP picture.');
  });
});

describe('AdminBanners', () => {
  let http: HttpTestingController;

  const render = (banners: AdminBanner[], activeCount = banners.length) => {
    TestBed.configureTestingModule({
      imports: [AdminBanners, translocoTesting()],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    startTranslations();
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(AdminBanners);
    fixture.detectChanges();
    http.expectOne(url).flush({ data: banners, meta: { max_active: 5, active_count: activeCount } });
    fixture.detectChanges();
    return fixture;
  };

  afterEach(() => http.verify());

  it('lists the banners in order with their state and Phnom Penh times', () => {
    const page = render(
      [
        banner(2, { title: 'Rainy sale', starts_at: '2026-12-20T02:00:00+00:00', state: 'scheduled', link_url: '/product-page' }),
        banner(1, { is_active: false, state: 'off' }),
      ],
      1,
    ).nativeElement as HTMLElement;

    expect(page.querySelector('.count-text')?.textContent).toContain('1 of 5 active');
    const rows = [...page.querySelectorAll('.banner-row')];
    expect(rows.map((row) => row.querySelector('strong')?.textContent)).toEqual(['Rainy sale', 'Banner 1']);
    expect(rows[0].textContent).toContain('Dec 20, 2026, 9:00:00 AM');
    expect(rows[0].textContent).toContain('No end');
    expect(rows[0].querySelector('.ui-status')?.textContent).toContain('Scheduled');
    expect(rows[1].querySelector('.ui-status')?.textContent).toContain('Off');
    expect(rows[1].textContent).toContain('Switch on');
  });

  it('creates a banner: the fields and the picture go up together', async () => {
    const fixture = render([]);
    const page = fixture.nativeElement as HTMLElement;
    const component = fixture.componentInstance;

    component.openForm();
    fixture.detectChanges();
    expect(component.form.controls.is_active.value).toBeTrue();

    // Without a picture or with a bad link nothing is sent
    component.form.patchValue({ title: ' Rainy sale ', link_url: '//evil.com', button_text: 'Shop' });
    component.save();
    fixture.detectChanges();
    expect(page.textContent).toContain('Choose a picture.');
    expect(page.textContent).toContain('Use a page of this shop');
    http.expectNone(url);

    const file = await picture(1600);
    const input = page.querySelector<HTMLInputElement>('input[type=file]')!;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    await waitUntil(() => component.image() !== null, 'the picture to be checked');

    component.form.patchValue({ link_url: '/product-page?category=phones', starts_at: '2026-12-20T09:00' });
    component.save();

    const request = http.expectOne((req) => req.method === 'POST' && req.url === url);
    const body = request.request.body as FormData;
    expect(body.get('title')).toBe('Rainy sale');
    expect(body.get('link_url')).toBe('/product-page?category=phones');
    expect(body.get('starts_at')).toBe('2026-12-20T09:00'); // Phnom Penh time, the server converts it
    expect(body.get('ends_at')).toBe('');
    expect(body.get('is_active')).toBe('1');
    expect(body.get('image')).toEqual(jasmine.any(File));
    request.flush({ data: banner(1) }, { status: 201, statusText: 'Created' });
    http.expectOne(url).flush({ data: [banner(1)], meta: { max_active: 5, active_count: 1 } });
  });

  it('the title is optional: a banner with only a picture can be saved', async () => {
    const fixture = render([]);
    const page = fixture.nativeElement as HTMLElement;
    const component = fixture.componentInstance;
    component.openForm();
    fixture.detectChanges();

    // No "required" mark next to the title, and an empty title is not an error
    const titleLabel = [...page.querySelectorAll('label')].find((label) => label.textContent?.includes('Title (English)'))!;
    expect(titleLabel.querySelector('.field-req')).toBeNull();
    expect(component.form.controls.title.valid).toBeTrue();

    const file = await picture(1600);
    const input = page.querySelector<HTMLInputElement>('input[type=file]')!;
    const transfer = new DataTransfer();
    transfer.items.add(file);
    input.files = transfer.files;
    input.dispatchEvent(new Event('change'));
    await waitUntil(() => component.image() !== null, 'the picture to be checked');
    component.save();

    const request = http.expectOne((req) => req.method === 'POST' && req.url === url);
    expect((request.request.body as FormData).get('title')).toBe(''); // the server saves it as "no title"
    request.flush({ data: banner(5, { title: null }) }, { status: 201, statusText: 'Created' });
    http.expectOne(url).flush({ data: [banner(5, { title: null })], meta: { max_active: 5, active_count: 1 } });
  });

  it('a banner without a title is called "Banner #5" in the list, the arrows, the edit form and the delete question', async () => {
    const fixture = render([banner(5, { title: null }), banner(6)]);
    const page = fixture.nativeElement as HTMLElement;
    const row = page.querySelector('.banner-row')!;

    expect(row.querySelector('strong')?.textContent?.trim()).toBe('Banner #5');
    expect(row.querySelector('[aria-label$="down"]')?.getAttribute('aria-label')).toBe('Move Banner #5 down');

    fixture.componentInstance.openForm(fixture.componentInstance.banners()[0]);
    fixture.detectChanges();
    expect(page.textContent).toContain('Edit Banner #5');

    fixture.componentInstance.deleteBanner(fixture.componentInstance.banners()[0]);
    await waitUntil(() => !!Swal.getTitle()?.textContent, 'the delete question');
    expect(Swal.getTitle()?.textContent).toBe('Delete "Banner #5"?');
    await settlePopups();
  });

  it('a banner with only a Khmer title is called by that title, not "Banner #5"', () => {
    const fixture = render([banner(5, { title: null, title_km: 'ការលក់រដូវវស្សា' })]);
    const row = (fixture.nativeElement as HTMLElement).querySelector('.banner-row')!;

    expect(fixture.componentInstance.nameOf(fixture.componentInstance.banners()[0])).toBe('ការលក់រដូវវស្សា');
    expect(row.querySelector('[aria-label$="down"]')?.getAttribute('aria-label')).toBe('Move ការលក់រដូវវស្សា down');
  });

  it('starts a new banner switched off when 5 are on already', () => {
    const fixture = render([1, 2, 3, 4, 5].map((id) => banner(id)));
    fixture.componentInstance.openForm();
    expect(fixture.componentInstance.form.controls.is_active.value).toBeFalse();
  });

  it('shows the server message when a 6th banner is switched on', () => {
    const fixture = render([banner(1, { is_active: false, state: 'off' })], 5);
    fixture.componentInstance.openForm(fixture.componentInstance.banners()[0]);
    fixture.componentInstance.form.patchValue({ is_active: true });
    fixture.componentInstance.save();

    const message = 'There are already 5 active banners. Switch one off (or wait until one ends) before switching this one on.';
    const request = http.expectOne(`${url}/1`);
    expect(request.request.method).toBe('PATCH');
    expect(request.request.body.link_url).toBeNull(); // an empty field is sent as null
    request.flush({ message, errors: { is_active: [message] } }, { status: 422, statusText: 'Unprocessable' });
    http.expectOne(url).flush({ data: [banner(1, { is_active: false, state: 'off' })], meta: { max_active: 5, active_count: 5 } });
    fixture.detectChanges();

    expect((fixture.nativeElement as HTMLElement).querySelector('.form-alert')?.textContent).toContain(message);
  });

  it('moves a banner down by saving the whole new order', () => {
    const fixture = render([banner(4), banner(2), banner(9)]);
    const downButtons = (fixture.nativeElement as HTMLElement).querySelectorAll<HTMLButtonElement>('[aria-label^="Move"][aria-label$="down"]');
    expect(downButtons[2].disabled).toBeTrue(); // the last one cannot go further down

    downButtons[0].click();
    const request = http.expectOne(`${url}/order`);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({ ids: [2, 4, 9] });
    request.flush({ data: [banner(2), banner(4), banner(9)], meta: { max_active: 5, active_count: 3 } });
    fixture.detectChanges();

    const titles = [...(fixture.nativeElement as HTMLElement).querySelectorAll('.banner-row strong')].map((t) => t.textContent);
    expect(titles).toEqual(['Banner 2', 'Banner 4', 'Banner 9']);
  });
});
