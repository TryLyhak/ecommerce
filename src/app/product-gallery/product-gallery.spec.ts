import { TestBed } from '@angular/core/testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { ProductGallery } from './product-gallery';

describe('ProductGallery', () => {
  it('gives focus back to the big picture when the full-screen viewer closes', async () => {
    TestBed.configureTestingModule({ imports: [ProductGallery, translocoTesting()] });
    const fixture = TestBed.createComponent(ProductGallery);
    fixture.componentRef.setInput('images', [
      { url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=', alt: 'Front' },
      { url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=#back', alt: 'Back' },
    ]);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;
    document.body.appendChild(page);

    // Open the viewer from the big picture, then close it with its Close button
    page.querySelector<HTMLElement>('.zoom-frame')!.click();
    fixture.detectChanges();
    document.querySelector<HTMLButtonElement>('.viewer-button.close')!.click();
    fixture.detectChanges();
    await new Promise((resolve) => setTimeout(resolve));

    expect(document.querySelector('.viewer-button')).toBeNull();
    expect(document.activeElement).toBe(page.querySelector('.zoom-frame'));
    page.remove();
  });

  it('a picture that cannot load: says "no image" instead of a broken box; the other pictures still work', () => {
    TestBed.configureTestingModule({ imports: [ProductGallery, translocoTesting()] });
    const fixture = TestBed.createComponent(ProductGallery);
    fixture.componentRef.setInput('images', [
      { url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=#gone', alt: 'Front' },
      { url: 'data:image/gif;base64,R0lGODlhAQABAAAAACw=#back', alt: 'Back' },
    ]);
    fixture.detectChanges();
    const page: HTMLElement = fixture.nativeElement;

    page.querySelector('.product-image')!.dispatchEvent(new Event('error'));
    fixture.detectChanges();
    expect(page.querySelector('.product-image')).toBeNull();
    expect(page.querySelector('.no-image')?.textContent?.trim()).toBeTruthy();

    page.querySelectorAll<HTMLButtonElement>('.thumb')[1].click();
    fixture.detectChanges();
    expect(page.querySelector('.product-image')?.getAttribute('alt')).toBe('Back');
  });
});
