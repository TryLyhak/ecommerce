import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../environments/environment';
import {
  ChatMessagePage,
  ChatSendResponse,
  ChatSummary,
} from '../models/chat.model';

// The customer's chat with the store. Every call means "MY conversation": there are no ids.
@Injectable({
  providedIn: 'root',
})
export class ChatService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/chat`;

  // GET /chat: my current conversation (or null) and the unread count
  getSummary(): Observable<ChatSummary> {
    return this.http
      .get<{ data: ChatSummary }>(this.apiUrl)
      .pipe(map((response) => response.data));
  }

  // GET /chat/messages. No cursor = the newest page. beforeId = older ones, afterId = newer ones.
  getMessages(cursor: { beforeId?: number; afterId?: number } = {}): Observable<ChatMessagePage> {
    let params = new HttpParams();
    if (cursor.beforeId) {
      params = params.set('before_id', cursor.beforeId);
    }
    if (cursor.afterId !== undefined) {
      params = params.set('after_id', cursor.afterId);
    }
    return this.http.get<ChatMessagePage>(`${this.apiUrl}/messages`, { params });
  }

  // POST /chat/messages: starts a new conversation by itself when none is open
  send(body: string): Observable<ChatSendResponse> {
    return this.http.post<ChatSendResponse>(`${this.apiUrl}/messages`, { body });
  }

  // POST /chat/read: I have read the store's messages
  markRead(): Observable<void> {
    return this.http.post(`${this.apiUrl}/read`, {}).pipe(map(() => undefined));
  }
}
