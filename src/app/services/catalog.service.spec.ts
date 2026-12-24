import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { environment } from '../../environments/environment';
import { CatalogService } from './catalog.service';

describe('CatalogService product filters', () => {
  let catalog: CatalogService;
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    catalog = TestBed.inject(CatalogService);
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('sends each brand as brand[] (never an empty one) and in stock as 1', () => {
    catalog.getProducts({ brand: ['Nova', ' ', 'Home&Co'], in_stock: true, page: 2 }).subscribe();

    const request = http.expectOne((r) => r.url === `${environment.apiUrl}/products`);
    expect(request.request.params.getAll('brand[]')).toEqual(['Nova', 'Home&Co']);
    expect(request.request.params.get('in_stock')).toBe('1');
    expect(request.request.params.get('page')).toBe('2');
    expect(request.request.urlWithParams).toContain('Home%26Co'); // & is sent safely
    request.flush({ data: [], meta: { total: 0, last_page: 1, current_page: 1, per_page: 12 } });
  });

  it('leaves out "in stock" and brands when they are off', () => {
    catalog.getProducts({ brand: [], in_stock: false }).subscribe();

    const request = http.expectOne((r) => r.url === `${environment.apiUrl}/products`);
    expect(request.request.params.keys()).toEqual([]);
    request.flush({ data: [], meta: { total: 0, last_page: 1, current_page: 1, per_page: 12 } });
  });

  it('getBrands returns the list from /brands', () => {
    let names: string[] = [];
    catalog.getBrands().subscribe((brands) => (names = brands.map((b) => `${b.name} ${b.count}`)));

    http.expectOne(`${environment.apiUrl}/brands`).flush({ data: [{ name: 'Nova', count: 3 }] });
    expect(names).toEqual(['Nova 3']);
  });
});
