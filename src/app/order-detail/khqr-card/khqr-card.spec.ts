import { TestBed } from '@angular/core/testing';
import { DomSanitizer } from '@angular/platform-browser';
import { translocoTesting } from '../../../testing/transloco-testing';
import { KhqrCard } from './khqr-card';

const field = (tag: string, value: string) => tag + String(value.length).padStart(2, '0') + value;

describe('KhqrCard', () => {
  const render = (payload: string, appLink: string | null = null) => {
    TestBed.configureTestingModule({ imports: [KhqrCard, translocoTesting()] });
    const fixture = TestBed.createComponent(KhqrCard);
    const sanitizer = TestBed.inject(DomSanitizer);

    fixture.componentRef.setInput('payload', payload);
    fixture.componentRef.setInput('qrImage', 'data:image/png;base64,AAAA');
    fixture.componentRef.setInput('fallbackAmount', 11.5);
    fixture.componentRef.setInput('appLink', appLink ? sanitizer.bypassSecurityTrustUrl(appLink) : null);
    fixture.detectChanges();

    return fixture.nativeElement as HTMLElement;
  };

  it('shows the KHQR header, the name, amount and currency read from the QR', () => {
    const card = render(field('53', '840') + field('54', '11.50') + field('59', 'Scott Shop'));

    expect(card.querySelector('.khqr-header')?.textContent?.trim()).toBe('KHQR');
    expect(card.querySelector('.khqr-merchant')?.textContent?.trim()).toBe('Scott Shop');
    expect(card.querySelector('.khqr-amount strong')?.textContent).toBe('11.50');
    expect(card.querySelector('.khqr-currency')?.textContent).toBe('USD');
    expect(card.querySelector('.khqr-qr')).not.toBeNull();
  });

  it('shows a KHR amount without decimals', () => {
    const card = render(field('53', '116') + field('54', '45000') + field('59', 'Scott Shop'));

    expect(card.querySelector('.khqr-amount strong')?.textContent).toBe('45,000');
    expect(card.querySelector('.khqr-currency')?.textContent).toBe('KHR');
  });

  it('falls back to the order amount and a shop name when the QR text is broken', () => {
    const card = render('not-a-khqr');

    expect(card.querySelector('.khqr-amount strong')?.textContent).toBe('11.50');
    expect(card.querySelector('.khqr-currency')?.textContent).toBe('USD');
    expect(card.querySelector('.khqr-merchant')?.textContent?.trim()).toBeTruthy();
  });

  it('shows "Pay with ABA Mobile" only when there is a deeplink', () => {
    expect(render('x').querySelector('.khqr-app-link')).toBeNull();

    TestBed.resetTestingModule();
    const link = render('x', 'abamobilebank://ababank.com?type=payway').querySelector('.khqr-app-link');
    expect(link?.getAttribute('href')).toBe('abamobilebank://ababank.com?type=payway');
  });
});
