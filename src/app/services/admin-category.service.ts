import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  AdminCategory,
  AdminCategoryInput,
} from '../models/admin-category.model';

@Injectable({
  providedIn: 'root',
})
export class AdminCategoryService {
  private http = inject(HttpClient);
  private apiUrl = environment.apiUrl;

  // GET /admin/categories (needs categories.view): top-level categories with their sub-categories
  list(): Observable<AdminCategory[]> {
    return this.http
      .get<{ data: AdminCategory[] }>(`${this.apiUrl}/admin/categories`)
      .pipe(map((response) => response.data));
  }

  // POST /admin/categories (needs categories.create)
  create(input: AdminCategoryInput): Observable<AdminCategory> {
    return this.http
      .post<{ data: AdminCategory }>(`${this.apiUrl}/admin/categories`, input)
      .pipe(map((response) => response.data));
  }

  // PATCH /admin/categories/{id} (needs categories.update)
  update(id: number, input: AdminCategoryInput): Observable<AdminCategory> {
    return this.http
      .patch<{
        data: AdminCategory;
      }>(`${this.apiUrl}/admin/categories/${id}`, input)
      .pipe(map((response) => response.data));
  }

  // DELETE /admin/categories/{id} (needs categories.delete).
  // The server refuses with a 409 when the category still has products or sub-categories.
  remove(id: number): Observable<unknown> {
    return this.http.delete(`${this.apiUrl}/admin/categories/${id}`);
  }
}
