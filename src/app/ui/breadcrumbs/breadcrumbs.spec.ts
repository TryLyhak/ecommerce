import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { translocoTesting } from '../../../testing/transloco-testing';
import { BreadcrumbItem, Breadcrumbs } from './breadcrumbs';

describe('Breadcrumbs', () => {
  const render = (items: BreadcrumbItem[]) => {
    TestBed.configureTestingModule({ imports: [Breadcrumbs, translocoTesting()], providers: [provideRouter([])] });
    const fixture = TestBed.createComponent(Breadcrumbs);
    fixture.componentRef.setInput('items', items);
    fixture.detectChanges();
    return fixture.nativeElement as HTMLElement;
  };

  it('is a named navigation with links, and the last item is the current page', () => {
    const element = render([{ label: 'Home', link: '/' }, { label: 'Fashion', link: '/product-page' }, { label: 'Linen shirt' }]);

    expect(element.querySelector('nav')?.getAttribute('aria-label')).toBe('Breadcrumb');
    expect(Array.from(element.querySelectorAll('a')).map((a) => a.getAttribute('href'))).toEqual(['/', '/product-page']);

    const current = element.querySelector('[aria-current="page"]');
    expect(current?.textContent?.trim()).toBe('Linen shirt');
    expect(current?.tagName).toBe('SPAN');
  });

  it('can link to a page with an address query (a parent category)', () => {
    const element = render([{ label: 'Fashion', link: ['/product-page'], queryParams: { category: 'fashion' } }, { label: 'Shirts' }]);

    expect(element.querySelector('a')?.getAttribute('href')).toBe('/product-page?category=fashion');
  });
});
