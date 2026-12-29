import { translate } from '@jsverse/transloco';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { Banner } from '../models/product.model';
import { Slider } from './slider';

const banner = (id: number, extra: Partial<Banner> = {}): Banner => ({
  id,
  title: `Banner ${id}`,
  title_km: null,
  subtitle: null,
  subtitle_km: null,
  button_text: null,
  button_text_km: null,
  link_url: null,
  image_url: `http://localhost:8000/storage/banners/${id}/a.jpg`,
  ...extra,
});

describe('Slider (home carousel)', () => {
  let fixture: ComponentFixture<Slider>;
  const render = (banners: Banner[] | null) => {
    TestBed.configureTestingModule({
      imports: [Slider, translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    fixture = TestBed.createComponent(Slider);
    fixture.componentRef.setInput('banners', banners);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('keeps the space with an empty box while the home page loads', () => {
    const page = render(null);
    expect(page.querySelector('.hero-placeholder')).not.toBeNull();
    expect(page.querySelectorAll('.carousel-item').length).toBe(0);
  });

  it('shows our own slide (two-tone headline, no arrows) when no banner is showing', () => {
    const page = render([]);
    expect(page.querySelectorAll('.carousel-item').length).toBe(1);
    expect(page.querySelector('.carousel-item img')?.getAttribute('src')).toBe('/pic2.jpg');
    expect(page.querySelector('h1.hero-title .hero-accent')).not.toBeNull();
    expect(page.querySelector('.hero-controls')).toBeNull();
  });

  describe('the title is optional', () => {
    it('a banner without a title: no empty heading; its text and button still show on the card', () => {
      const page = render([banner(1, { title: null, subtitle: 'Up to 80% off', link_url: '/product-page' })]);
      const slide = page.querySelector('.carousel-item.active')!;

      expect(slide.querySelector('h2, .hero-title')).withContext('no empty heading').toBeNull();
      expect(slide.querySelector('.hero-card .hero-copy')?.textContent?.trim()).toBe('Up to 80% off');
      expect(slide.querySelector('.hero-card a')).not.toBeNull();
    });

    it('a banner with no title, no text and no button: no card at all, only the picture', () => {
      const page = render([banner(1, { title: null })]);
      const slide = page.querySelector('.carousel-item.active')!;

      expect(slide.querySelector('.hero-card')).withContext('no empty card').toBeNull();
      expect(slide.querySelector('.hero-photo img')).not.toBeNull();
    });

    it('only pictures (their text is in the picture): shows them whole; one banner with text keeps the normal hero', () => {
      const page = render([banner(1, { title: null }), banner(2, { title: null })]);
      expect(page.querySelector('.hero')!.classList).toContain('hero--pictures');

      fixture.componentRef.setInput('banners', [banner(1, { title: null }), banner(2)]);
      fixture.detectChanges();
      expect(page.querySelector('.hero')!.classList).not.toContain('hero--pictures');
    });

    it('the page always has exactly one h1: the shop\'s own hidden heading, whatever the banner titles', () => {
      const page = render([banner(1, { title: null }), banner(2)]);
      const h1s = page.querySelectorAll('h1');

      expect(h1s.length).toBe(1);
      expect(h1s[0].classList).toContain('visually-hidden');
      expect(h1s[0].textContent?.replace(/\s+/g, ' ').trim()).toBe(
        `${translate('home.titleStart')} ${translate('home.titleEm')}`,
      );
    });

    it('a banner link always has a name, and the picture is never a link (it stays decorative)', () => {
      const page = render([banner(1, { title: null, link_url: '/product-page' })]);
      const slide = page.querySelector('.carousel-item.active')!;
      const link = slide.querySelector('a')!;

      expect(link.textContent?.trim()).toBe(translate('slider.bannerCta')); // no button text: the shop's own words
      expect(slide.querySelector('a img')).toBeNull();
      expect(slide.querySelector('.hero-photo img')?.getAttribute('alt')).toBe('');
    });
  });

  // Which slide and which dot are active, e.g. "1/1" = the second slide and the second dot
  const shown = (page: HTMLElement) => {
    fixture.detectChanges();
    const slide = [...page.querySelectorAll('.carousel-item')].findIndex((item) => item.classList.contains('active'));
    const dots = [...page.querySelectorAll('.carousel-indicators button')];
    const dot = dots.findIndex((button) => button.classList.contains('active') && button.getAttribute('aria-current') === 'true');
    return `${slide}/${dot}`;
  };

  it('never plays by itself, and shows three true trust badges', async () => {
    const page = render([banner(1), banner(2)]);
    await new Promise((resolve) => setTimeout(resolve, 50));
    expect(shown(page)).toBe('0/0'); // still the first banner: no timer moves it
    expect(page.querySelector('.carousel')!.hasAttribute('data-bs-ride')).toBeFalse();
    expect([...page.querySelectorAll('.hero-trust li')].map((li) => li.textContent!.trim())).toEqual([
      'Cash on delivery',
      'KHQR payments',
      'Delivery to your province',
    ]);
  });

  it('moves with the arrows, the dots and the Left / Right keys, and wraps around', async () => {
    const page = render([banner(1), banner(2), banner(3)]);
    const [prev, next] = [...page.querySelectorAll<HTMLButtonElement>('.hero-controls > .ui-icon-btn')];
    const wait = () => new Promise((resolve) => setTimeout(resolve, 20)); // no CSS animation in the tests

    next.click();
    await wait();
    expect(shown(page)).toBe('1/1');
    prev.click();
    await wait();
    prev.click(); // from the first banner back to the last
    await wait();
    expect(shown(page)).toBe('2/2');
    page.querySelectorAll<HTMLButtonElement>('.carousel-indicators button')[0].click();
    await wait();
    expect(shown(page)).toBe('0/0');

    const hero = page.querySelector('.carousel')!;
    hero.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await wait();
    expect(shown(page)).toBe('1/1');
    hero.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowLeft', bubbles: true }));
    await wait();
    expect(shown(page)).toBe('0/0');
  });

  it('tells screen readers the new slide after a change, and says nothing on first load', async () => {
    const page = render([banner(1), banner(2), banner(3)]);
    const live = page.querySelector('[aria-live="polite"]')!;
    expect(live.getAttribute('aria-atomic')).toBe('true');
    expect(live.textContent!.trim()).toBe(''); // first load: silent

    page.querySelector<HTMLButtonElement>('.hero-controls > .ui-icon-btn:last-child')!.click();
    await new Promise((resolve) => setTimeout(resolve, 20));
    fixture.detectChanges();
    expect(live.textContent!.trim()).toBe('Slide 2 of 3');

    // The banners reload (not the visitor's doing): nothing new is read out
    fixture.componentRef.setInput('banners', [banner(1), banner(2)]);
    fixture.detectChanges();
    expect(page.querySelector('[aria-live="polite"]')!.textContent!.trim()).toBe('');
  });

  it('keeps the keyboard focus when the arrow keys are pressed on a slide link', async () => {
    // The first banner has a link, the second has none: the focus goes to the second dot
    const page = render([banner(1, { button_text: 'Shop', link_url: '/product-page' }), banner(2)]);
    document.body.appendChild(page);
    const link = page.querySelector<HTMLElement>('.carousel-item.active a')!;
    link.focus();
    link.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    await new Promise((resolve) => setTimeout(resolve, 20));

    expect(shown(page)).toBe('1/1');
    expect(document.activeElement).toBe(page.querySelectorAll('.carousel-indicators button')[1]);
    page.remove();
  });

  it('goes back to the first banner when the list reloads shorter', async () => {
    const page = render([banner(1), banner(2), banner(3)]);
    page.querySelectorAll<HTMLButtonElement>('.carousel-indicators button')[2].click();
    await new Promise((resolve) => setTimeout(resolve, 20));
    expect(shown(page)).toBe('2/2');

    fixture.componentRef.setInput('banners', [banner(1), banner(2)]);
    expect(shown(page)).toBe('0/0'); // never an empty hero
  });

  it('shows the banners in order, with shop links only', () => {
    const page = render([
      banner(7, { title: 'Rainy sale', subtitle: 'Up to 30% off', button_text: 'See phones', link_url: '/product-page?category=phones' }),
      banner(3, { link_url: '/product/asus-g16' }), // a link without button text gets "Shop now"
      banner(9, { button_text: 'Bad', link_url: '//evil.com' }), // never a link to another site
    ]);

    const slides = [...page.querySelectorAll('.carousel-item')];
    expect(slides.map((slide) => slide.querySelector('h2')?.textContent?.trim())).toEqual(['Rainy sale', 'Banner 3', 'Banner 9']);
    expect(slides[0].classList).toContain('active');
    // The title is on the page as text, so the photo needs no second name
    expect(slides[0].querySelector('img')?.getAttribute('alt')).toBe('');
    expect(page.querySelectorAll('h1').length).toBe(1); // the page title, for screen readers
    expect(slides[0].querySelector('p')?.textContent).toContain('Up to 30% off');

    const links = slides.map((slide) => slide.querySelector('a'));
    expect(links[0]?.getAttribute('href')).toBe('/product-page?category=phones');
    expect(links[0]?.textContent).toContain('See phones');
    expect(links[1]?.getAttribute('href')).toBe('/product/asus-g16');
    expect(links[1]?.textContent).toContain('Shop now');
    expect(links[2]).toBeNull();

    expect(page.querySelectorAll('.carousel-indicators button').length).toBe(3);
  });

  it('hides a banner picture that cannot load (no broken-picture box), the title and badges stay', () => {
    const page = render([banner(1)]);
    const picture = page.querySelector<HTMLImageElement>('.hero-photo img')!;
    expect(picture.hidden).toBeFalse();

    picture.dispatchEvent(new Event('error')); // the file is missing
    fixture.detectChanges();

    expect(picture.hidden).toBeTrue();
    expect(page.querySelector('.hero-title')?.textContent?.trim()).toBe('Banner 1');
    expect(page.querySelectorAll('.hero-trust li').length).toBe(3);
  });

  describe('a banner that is only a picture, and the picture cannot load', () => {
    const picture = (id: number) => banner(id, { title: null });
    const fail = (page: HTMLElement, part: string) => {
      page.querySelector<HTMLImageElement>(`.hero-photo img[src*="${part}"]`)!.dispatchEvent(new Event('error'));
      fixture.detectChanges();
    };

    it('leaves it out, so the visitor never sees an empty slide', () => {
      const page = render([picture(1), picture(2)]);
      fail(page, '/1/');
      expect(page.querySelectorAll('.carousel-item').length).toBe(1);
      expect(page.querySelector('.carousel-item.active img')?.getAttribute('src')).toContain('/2/');
      expect(page.querySelector('.hero-controls')).toBeNull(); // one slide: no arrows
    });

    it('shows our own slide when no picture is left', () => {
      const page = render([picture(1)]);
      fail(page, '/1/');
      expect(page.querySelector('.hero-title')?.textContent).toContain('Find something beautiful.');
      expect(page.querySelectorAll('h1').length).toBe(1);
      expect(page.querySelector('.hero')!.classList).not.toContain('hero--pictures');
    });

    it('keeps a slide on screen when the picture fails while it is sliding in', async () => {
      const page = render([picture(1), picture(2)]);
      const slide = page.querySelector<HTMLElement>('.carousel-item')!;
      slide.style.transition = 'transform 0.05s';
      page.querySelectorAll<HTMLButtonElement>('.hero-controls > .ui-icon-btn')[1].click();
      fail(page, '/2/');
      await new Promise((resolve) => setTimeout(resolve, 120));
      fixture.detectChanges();
      expect(page.querySelectorAll('.carousel-item.active').length).toBe(1);
    });
  });

  it('shows the new picture when the shop replaces a broken one', () => {
    const page = render([banner(1)]);
    page.querySelector('.hero-photo img')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    fixture.componentRef.setInput('banners', [banner(1, { image_url: 'http://localhost:8000/storage/banners/1/new.jpg' })]);
    fixture.detectChanges();
    expect(page.querySelector<HTMLImageElement>('.hero-photo img')!.hidden).toBeFalse();
  });

  it('a finger that scrolls the page down does not change the banner', () => {
    const page = render([banner(1), banner(2)]);
    const hero = page.querySelector<HTMLElement>('.hero')!;
    const finger = (type: string, x: number, y: number) => {
      const touch = new Touch({ identifier: 1, target: hero, clientX: x, clientY: y });
      hero.dispatchEvent(new TouchEvent(type, { touches: type === 'touchstart' ? [touch] : [], changedTouches: [touch] }));
    };
    finger('touchstart', 200, 400);
    finger('touchend', 150, 100); // 50 px sideways, but 300 px up
    expect(fixture.componentInstance.current()).toBe(0);
    finger('touchstart', 200, 400);
    finger('touchend', 120, 390);
    expect(fixture.componentInstance.current()).toBe(1);
  });

  describe('computers (768 px and wider): one full-width picture, the text on small cards on top', () => {
    // A small picture made in the test, so nothing is downloaded
    const picture = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="20"><rect width="40" height="20" fill="#c00"/></svg>');
    let page: HTMLElement;

    // Bootstrap's carousel rule (its CSS is not loaded in tests): only the active slide shows
    const carouselRule = document.createElement('style');
    carouselRule.textContent = '.carousel-item:not(.active) { display: none; }';

    const show = async (banners: Banner[]) => {
      document.head.appendChild(carouselRule);
      page = render(banners);
      document.body.appendChild(page); // so the component's styles and sizes apply
      await new Promise((resolve) => setTimeout(resolve, 50)); // the picture loads
      fixture.detectChanges();
    };
    const centre = (el: Element) => {
      const box = el.getBoundingClientRect();
      return [box.left + box.width / 2, box.top + box.height / 2] as const;
    };
    // What the pointer would hit in the middle of el
    const onTop = (el: Element) => el.contains(document.elementFromPoint(...centre(el)));

    beforeEach(() => expect(window.innerWidth).withContext('the test window is a computer width').toBeGreaterThanOrEqual(768));
    afterEach(() => {
      page.remove();
      carouselRule.remove();
    });

    it('the picture covers the whole banner without stretching, under the title, badges and controls', async () => {
      await show([banner(1, { image_url: picture }), banner(2, { image_url: picture })]);
      const hero = page.querySelector('.hero')!.getBoundingClientRect();
      const slide = page.querySelector('.carousel-item.active .hero-slide')!.getBoundingClientRect();
      const photo = page.querySelector('.carousel-item.active .hero-photo')!.getBoundingClientRect();

      expect(Math.round(slide.width)).withContext('the slide is as wide as the banner').toBe(Math.round(hero.width));
      expect([photo.left, photo.top, photo.width, photo.height].map(Math.round)).toEqual(
        [slide.left, slide.top, slide.width, slide.height].map(Math.round),
      );
      expect(getComputedStyle(page.querySelector('.carousel-item.active .hero-photo img')!).objectFit).toBe('cover');
      expect(onTop(page.querySelector('.carousel-item.active .hero-title')!)).withContext('title on top').toBeTrue();
      expect(onTop(page.querySelector('.hero-trust li')!)).withContext('badges on top').toBeTrue();
      expect(onTop(page.querySelector('.hero-controls')!)).withContext('controls on top').toBeTrue();
    });

    it('the text keeps its colours on small solid cards; the picture has no tint; four rounded corners', async () => {
      await show([banner(1, { image_url: picture })]);
      const hero = getComputedStyle(page.querySelector('.hero')!);
      const photo = page.querySelector('.carousel-item.active .hero-photo')!;
      const title = page.querySelector('.carousel-item.active .hero-title')!;

      // No tint and no gradient anywhere over the picture
      const img = getComputedStyle(photo.querySelector('img')!);
      expect(getComputedStyle(photo, '::after').content).toBe('none');
      expect([img.filter, img.opacity]).toEqual(['none', '1']);
      expect(getComputedStyle(photo).backgroundImage).toBe('none');
      expect(getComputedStyle(page.querySelector('.carousel-item.active .hero-slide')!).backgroundImage).toBe('none');
      expect(hero.backgroundColor).toBe('rgba(0, 0, 0, 0)');

      // The title and the badges each sit on a solid card (no gradient), with the usual text colour
      for (const card of [title.closest('.hero-card')!, page.querySelector('.hero-trust')!]) {
        const style = getComputedStyle(card);
        expect(style.backgroundImage).toBe('none');
        expect(style.backgroundColor).toMatch(/^rgb\(/); // solid: rgb(), not see-through rgba()
        expect(parseFloat(style.borderTopLeftRadius)).toBeGreaterThan(0);
      }
      expect(getComputedStyle(title).color).toBe(getComputedStyle(document.body).color);

      // The cards are small: they do not cover the picture's right side
      const slideBox = page.querySelector('.carousel-item.active .hero-slide')!.getBoundingClientRect();
      const cardBox = title.closest('.hero-card')!.getBoundingClientRect();
      expect(cardBox.right).toBeLessThan(slideBox.left + slideBox.width / 2);

      for (const corner of ['TopLeft', 'TopRight', 'BottomLeft', 'BottomRight'] as const) {
        expect(parseFloat(hero[`border${corner}Radius`])).withContext(corner).toBeGreaterThan(0);
      }
      expect(hero.overflow).toBe('hidden');
    });

    it('a long title with a subtitle and a button never runs under the badge card', async () => {
      await show([
        banner(1, {
          image_url: picture,
          title: 'The biggest end of year sale for the whole family',
          subtitle: 'Up to 80% off thousands of things for your home, your kitchen and your garden',
          link_url: '/product-page',
          button_text: 'Shop the sale',
        }),
      ]);
      page.style.width = '707px'; // the banner's width on a 768 px screen, where the badges stack
      fixture.detectChanges();
      const card = page.querySelector('.carousel-item.active .hero-card')!.getBoundingClientRect();
      const badges = page.querySelector('.hero-trust')!.getBoundingClientRect();
      expect(card.bottom).toBeLessThanOrEqual(badges.top);
    });

    it('the focus ring of the arrows stays on their pill, not on the picture', async () => {
      await show([banner(1, { image_url: picture }), banner(2, { image_url: picture })]);
      const arrow = page.querySelector<HTMLButtonElement>('.hero-controls button')!;
      arrow.focus({ focusVisible: true } as FocusOptions);
      const ring = getComputedStyle(arrow);
      const reach = parseFloat(ring.outlineOffset) + parseFloat(ring.outlineWidth); // how far the ring goes outside the button
      const box = arrow.getBoundingClientRect();
      const pill = page.querySelector('.hero-controls')!.getBoundingClientRect();

      expect(arrow.matches(':focus-visible')).toBeTrue();
      expect(box.top - reach).toBeGreaterThanOrEqual(pill.top);
      expect(box.bottom + reach).toBeLessThanOrEqual(pill.bottom);
      expect(box.left - reach).toBeGreaterThanOrEqual(pill.left);
    });

    it('a banner whose picture cannot load: the soft solid background with dark text', async () => {
      await show([banner(1, { image_url: picture })]);
      const img = page.querySelector<HTMLImageElement>('.hero-photo img')!;
      img.dispatchEvent(new Event('error'));
      fixture.detectChanges();

      const slide = getComputedStyle(page.querySelector('.carousel-item.active .hero-slide')!);
      expect(slide.backgroundColor).not.toBe('rgba(0, 0, 0, 0)');
      expect(getComputedStyle(page.querySelector('.carousel-item.active .hero-photo')!).display).toBe('none');
    });
  });

  it('has no arrows or dots for a single banner', () => {
    const page = render([banner(1)]);
    expect(page.querySelectorAll('.carousel-item').length).toBe(1);
    expect(page.querySelector('.hero-controls')).toBeNull();
    expect(page.querySelector('.carousel-indicators')).toBeNull();
  });
});
