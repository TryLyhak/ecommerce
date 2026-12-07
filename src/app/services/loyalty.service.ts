import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoyaltyInfo, LoyaltyTransaction } from '../models/loyalty.model';
import { PaginatedResponse } from '../models/product.model';

// The signed-in customer's own loyalty points
@Injectable({
  providedIn: 'root',
})
export class LoyaltyService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /loyalty: the balance and the rules
  getInfo(): Observable<LoyaltyInfo> {
    return this.http
      .get<{ data: LoyaltyInfo }>(`${this.apiUrl}/loyalty`)
      .pipe(map((response) => response.data));
  }

  // GET /loyalty/transactions: the history, newest first
  getTransactions(page = 1): Observable<PaginatedResponse<LoyaltyTransaction>> {
    const params = new HttpParams().set('page', page);

    return this.http.get<PaginatedResponse<LoyaltyTransaction>>(
      `${this.apiUrl}/loyalty/transactions`,
      { params },
    );
  }
}
