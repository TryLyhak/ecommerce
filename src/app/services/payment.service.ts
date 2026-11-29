import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { PaymentMethodsInfo } from '../models/order.model';

@Injectable({
  providedIn: 'root',
})
export class PaymentService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /payments/methods (public): which payment methods work right now
  getMethods(): Observable<PaymentMethodsInfo> {
    return this.http
      .get<{ data: PaymentMethodsInfo }>(`${this.apiUrl}/payments/methods`)
      .pipe(map((response) => response.data));
  }
}
