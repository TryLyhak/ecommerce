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

  it('shows the 2 standard slides when no banner is showing', () => {
    const page = render([]);
    expect(page.querySelectorAll('.carousel-item').length).toBe(2);
    expect(page.querySelector('.carousel-item img')?.getAttribute('src')).toBe('/pic1.avif');
    expect(page.querySelector('.carousel-control-next')).not.toBeNull();
  });

  it('shows the banners in order, with shop links only', () => {
    const page = render([
      banner(7, { title: 'Rainy sale', subtitle: 'Up to 30% off', button_text: 'See phones', link_url: '/product-page?category=phones' }),
      banner(3, { link_url: '/product/asus-g16' }), // a link without button text gets "Shop now"
      banner(9, { button_text: 'Bad', link_url: '//evil.com' }), // never a link to another site
    ]);

    const slides = [...page.querySelectorAll('.carousel-item')];
    expect(slides.map((slide) => slide.querySelector('h5')?.textContent?.trim())).toEqual(['Rainy sale', 'Banner 3', 'Banner 9']);
    expect(slides[0].classList).toContain('active');
    expect(slides[0].querySelector('img')?.getAttribute('alt')).toBe('Rainy sale');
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
    expect(page.querySelector('.carousel-control-next')).toBeNull();
    expect(page.querySelector('.carousel-indicators')).toBeNull();
  });
});
