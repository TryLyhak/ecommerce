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

  it('has no arrows or dots for a single banner', () => {
    const page = render([banner(1)]);
    expect(page.querySelectorAll('.carousel-item').length).toBe(1);
    expect(page.querySelector('.hero-controls')).toBeNull();
    expect(page.querySelector('.carousel-indicators')).toBeNull();
  });
});
