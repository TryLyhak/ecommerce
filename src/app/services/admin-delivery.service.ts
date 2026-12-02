import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { DeliveryZone } from '../models/address.model';

// What the form sends to the API
export interface DeliveryZoneInput {
  fee: number;
  free_delivery_min: number | null; // null = delivery is never free in this zone
  is_active: boolean;
}

@Injectable({
  providedIn: 'root',
})
export class AdminDeliveryService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/delivery-zones (needs settings.manage). Includes zones that are switched off.
  list(): Observable<DeliveryZone[]> {
    return this.http
      .get<{ data: DeliveryZone[] }>(`${this.apiUrl}/admin/delivery-zones`)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/delivery-zones/{id} (needs settings.manage)
  update(id: number, input: DeliveryZoneInput): Observable<DeliveryZone> {
    return this.http
      .patch<{
        data: DeliveryZone;
      }>(`${this.apiUrl}/admin/delivery-zones/${id}`, input)
      .pipe(map((response) => response.data));
  }
}
