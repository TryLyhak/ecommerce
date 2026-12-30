import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { DeliveryQuote, DeliveryZone } from '../models/address.model';
import { RecentAnswer } from '../utils/recent-answer';

@Injectable({
  providedIn: 'root',
})
export class DeliveryService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /delivery/zones (public): the zones we deliver to, with their fees
  // justOpened: the page is opening, so it may share the question the header just asked
  getZones(justOpened = false): Observable<DeliveryZone[]> {
    return justOpened ? this.zones.reuse() : this.zones.ask();
  }

  private zones = new RecentAnswer(
    this.http.get<{ data: DeliveryZone[] }>(`${this.apiUrl}/delivery/zones`).pipe(map((response) => response.data)),
  );

  // The provinces we deliver to, for the address form's dropdown (Phnom Penh first)
  getProvinces(): Observable<string[]> {
    return this.getZones(true).pipe(
      map((zones) => {
        const provinces = zones.flatMap((zone) => zone.provinces ?? []);
        return [...new Set(provinces)].sort((a, b) => {
          if (a === 'Phnom Penh') return -1;
          if (b === 'Phnom Penh') return 1;
          return a.localeCompare(b);
        });
      }),
    );
  }

  // GET /delivery/quote?address_id=1&coupon_code=WELCOME10&redeem_points=200 (needs a login).
  // The server works out the discount, the points, the fee and the total from the saved cart,
  // never from the browser.
  getQuote(
    addressId: number,
    couponCode: string | null = null,
    redeemPoints: number | null = null,
  ): Observable<DeliveryQuote> {
    let params = new HttpParams().set('address_id', addressId);

    if (couponCode) {
      params = params.set('coupon_code', couponCode);
    }
    if (redeemPoints) {
      params = params.set('redeem_points', redeemPoints);
    }

    return this.http
      .get<{ data: DeliveryQuote }>(`${this.apiUrl}/delivery/quote`, { params })
      .pipe(map((response) => response.data));
  }
}
