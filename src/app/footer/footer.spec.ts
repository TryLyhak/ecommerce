import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { translocoTesting } from '../../testing/transloco-testing';
import { routes } from '../app.routes';
import { ShopMenu } from '../services/shop-menu.service';
import { Footer } from './footer';

describe('Footer', () => {
  const render = () => {
    TestBed.configureTestingModule({
      imports: [Footer, translocoTesting()],
      providers: [
        provideRouter([]),
        { provide: ShopMenu, useValue: { saleRunning: signal(true), hasBestSellers: signal(true) } },
      ],
    });
    const fixture = TestBed.createComponent(Footer);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('has the help pages and Contact under "Customer service"', () => {
    const links = [...render().querySelectorAll('nav[aria-labelledby="footer-service"] a')];
    expect(links.slice(0, 4).map((link) => [link.textContent!.trim(), link.getAttribute('href')])).toEqual([
      ['Questions and answers', '/faq'],
      ['Returns and refunds', '/returns'],
      ['Your privacy', '/privacy'],
      ['Contact us', '/contact'],
    ]);
  });

  it('links only to pages that exist', () => {
    const pages = routes.map((route) => '/' + route.path);
    for (const link of render().querySelectorAll('a')) {
      const address = link.getAttribute('href')!.split(/[?#]/)[0];
      expect(pages).withContext(link.textContent!.trim()).toContain(address);
    }
  });
});
