import { Observable, shareReplay } from 'rxjs';

const RECENT_MS = 10_000;

// When a page opens, the header and the page can need the same data at the same moment.
// ask():   always asks the server, and remembers that answer for a short time.
// reuse(): joins the question asked less than 10 seconds ago (also one still on its way),
//          otherwise it asks. A failed question is never reused.
export class RecentAnswer<T> {
  private last: { askedAt: number; answer: Observable<T> } | null = null;

  constructor(private request: Observable<T>) {}

  ask(): Observable<T> {
    const answer = this.request.pipe(shareReplay({ bufferSize: 1, refCount: true }));
    this.last = { askedAt: Date.now(), answer };
    return answer;
  }

  reuse(): Observable<T> {
    return this.last && Date.now() - this.last.askedAt < RECENT_MS ? this.last.answer : this.ask();
  }
}
