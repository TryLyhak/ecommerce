import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { map, tap } from 'rxjs/operators';
import { environment } from '../../environments/environment';
import {
  ActiveFlashSalesResponse,
  Brand,
  Category,
  FlashSale,
  HomeSections,
  PaginatedResponse,
  Product,
  ProductDetailResponse,
  ProductFilters,
  ProductLookupResponse,
  ShopMenuData,
} from '../models/product.model';
import { RecentAnswer } from '../utils/recent-answer';
import { ClockService } from './clock.service';

@Injectable({
  providedIn: 'root',
})
export class CatalogService {
  private http = inject(HttpClient);
  private clock = inject(ClockService);

  // The API address comes from the environment file, never hardcoded
  private apiUrl = environment.apiUrl;

  // GET /products (with optional search, category, price filters, sorting, paging)
  getProducts(
    filters: ProductFilters = {},
  ): Observable<PaginatedResponse<Product>> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (key === 'brand' && Array.isArray(value)) {
        // Each brand is its own brand[]= (an empty one would be refused by the API)
        for (const brand of value) {
          if (brand.trim() !== '') {
            params = params.append('brand[]', brand);
          }
        }
      } else if (key === 'in_stock') {
        // The API reads 1 as "yes"; "no" is simply left out
        if (value === true) {
          params = params.set('in_stock', '1');
        }
      } else if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<Product>>(
      `${this.apiUrl}/products`,
      { params },
    );
  }

  // GET /home: featured, new arrivals, best sellers and categories, in one request
  getHome(): Observable<HomeSections> {
    return this.http
      .get<{ data: HomeSections }>(`${this.apiUrl}/home`)
      .pipe(map((response) => response.data));
  }

  // GET /products/lookup?ids=3,8,5 (at most 20): the products in that order, plus the ids
  // that are no longer for sale
  lookupProducts(ids: number[]): Observable<ProductLookupResponse> {
    return this.http.get<ProductLookupResponse>(`${this.apiUrl}/products/lookup`, {
      params: new HttpParams().set('ids', ids.join(',')),
    });
  }

  // GET /products/compare?ids=3,8 (at most 4): the products with their specs, in that order,
  // plus the ids that are no longer for sale
  compareProducts(ids: number[]): Observable<ProductLookupResponse> {
    return this.http.get<ProductLookupResponse>(`${this.apiUrl}/products/compare`, {
      params: new HttpParams().set('ids', ids.join(',')),
    });
  }

  // GET /products/{slug} (the product plus related products)
  getProduct(slug: string): Observable<ProductDetailResponse> {
    return this.http.get<ProductDetailResponse>(
      `${this.apiUrl}/products/${slug}`,
    );
  }

  // GET /flash-sales/active (the sales running right now, ending soonest first)
  // justOpened: the page is opening, so it may share the question the header just asked
  getActiveFlashSales(justOpened = false): Observable<FlashSale[]> {
    return justOpened ? this.activeFlashSales.reuse() : this.activeFlashSales.ask();
  }

  private activeFlashSales = new RecentAnswer(
    this.http.get<ActiveFlashSalesResponse>(`${this.apiUrl}/flash-sales/active`).pipe(
      // Use the server's time so every countdown is right, even on a phone with a wrong clock
      tap((response) => this.clock.syncWithServer(response.meta.server_time)),
      map((response) => response.data),
    ),
  );

  // GET /brands: the brands of the products the shop shows, with counts, sorted by name
  getBrands(): Observable<Brand[]> {
    return this.http
      .get<{ data: Brand[] }>(`${this.apiUrl}/brands`)
      .pipe(map((response) => response.data));
  }

  // GET /categories: the category tree, and whether the "Best sellers" link has something to show
  getMenu(): Observable<ShopMenuData> {
    return this.http
      .get<{ data: Category[]; meta?: { has_best_sellers: boolean } }>(`${this.apiUrl}/categories`)
      .pipe(
        map((response) => ({
          categories: response.data,
          hasBestSellers: response.meta?.has_best_sellers ?? false,
        })),
      );
  }

  // GET /categories (top-level categories with their children)
  getCategories(): Observable<Category[]> {
    return this.http
      .get<{ data: Category[] }>(`${this.apiUrl}/categories`)
      .pipe(map((response) => response.data));
  }
}
