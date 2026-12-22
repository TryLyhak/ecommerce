import { TestBed } from '@angular/core/testing';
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
  const render = (banners: Banner[] | null) => {
    TestBed.configureTestingModule({
      imports: [Slider, translocoTesting()],
      providers: [provideRouter([]), provideHttpClient(), provideHttpClientTesting()],
    });
    const fixture = TestBed.createComponent(Slider);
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

  it('never plays by itself, and shows three true trust badges', () => {
    const page = render([banner(1), banner(2)]);
    const carousel = page.querySelector('.carousel')!;
    expect(carousel.hasAttribute('data-bs-ride')).toBeFalse();
    expect(carousel.getAttribute('data-bs-interval')).toBe('false');
    expect([...page.querySelectorAll('.hero-trust li')].map((li) => li.textContent!.trim())).toEqual([
      'Cash on delivery',
      'KHQR payments',
      'Delivery to your province',
    ]);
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
