import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import { AdminBanner, AdminBannerList, BannerInput } from '../models/admin-banner.model';

// All admin calls for the home page banners (they need the promotions.manage permission)
@Injectable({
  providedIn: 'root',
})
export class AdminBannerService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/admin/banners`;

  // GET /admin/banners: all banners in carousel order, plus how many are active (max 5)
  list(): Observable<AdminBannerList> {
    return this.http.get<AdminBannerList>(this.url);
  }

  // POST /admin/banners: the fields and the picture together, as a form with a file
  create(input: BannerInput, image: File): Observable<AdminBanner> {
    const body = new FormData();
    for (const [key, value] of Object.entries(input)) {
      // A form can only carry text: true/false become 1/0 ('' is read as "empty" by the server)
      body.append(key, typeof value === 'boolean' ? (value ? '1' : '0') : value);
    }
    body.append('image', image);

    return this.http.post<{ data: AdminBanner }>(this.url, body).pipe(map((response) => response.data));
  }

  // PATCH /admin/banners/{id}: any fields, e.g. { is_active: false }
  update(id: number, input: Partial<BannerInput>): Observable<AdminBanner> {
    // An empty text means "clear it": the server wants null for that
    const body = Object.fromEntries(Object.entries(input).map(([key, value]) => [key, value === '' ? null : value]));

    return this.http.patch<{ data: AdminBanner }>(`${this.url}/${id}`, body).pipe(map((response) => response.data));
  }

  // POST /admin/banners/{id}/image: a new picture (the server deletes the old file)
  changeImage(id: number, image: File): Observable<AdminBanner> {
    const body = new FormData();
    body.append('image', image);

    return this.http.post<{ data: AdminBanner }>(`${this.url}/${id}/image`, body).pipe(map((response) => response.data));
  }

  // PUT /admin/banners/order: every banner id, in the new order
  reorder(ids: number[]): Observable<AdminBannerList> {
    return this.http.put<AdminBannerList>(`${this.url}/order`, { ids });
  }

  // DELETE /admin/banners/{id}: the banner and its picture
  remove(id: number): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.url}/${id}`);
  }
}
