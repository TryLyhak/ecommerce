import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaginatedResponse } from '../models/product.model';
import { StockAdjustInput, StockFilters, StockMovement } from '../models/stock.model';

@Injectable({
  providedIn: 'root',
})
export class AdminStockService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/stock-movements (needs inventory.view). The newest changes first.
  list(filters: StockFilters = {}): Observable<PaginatedResponse<StockMovement>> {
    let params = new HttpParams();

    // Only send filters that actually have a value
    for (const [key, value] of Object.entries(filters)) {
      if (value !== undefined && value !== null && value !== '') {
        params = params.set(key, String(value));
      }
    }

    return this.http.get<PaginatedResponse<StockMovement>>(`${this.apiUrl}/admin/stock-movements`, {
      params,
    });
  }

  // POST /admin/products/{id}/stock-adjustments (needs inventory.adjust). Returns the history row.
  adjust(productId: number, input: StockAdjustInput): Observable<StockMovement> {
    return this.http
      .post<{ data: StockMovement }>(`${this.apiUrl}/admin/products/${productId}/stock-adjustments`, input)
      .pipe(map((response) => response.data));
  }
}
