import { Observable, Subject, defer, of, throwError } from 'rxjs';
import { RecentAnswer } from './recent-answer';

describe('RecentAnswer: the header and the page share one question', () => {
  let asked: number;
  let answers: Subject<string>[];
  const make = () =>
    new RecentAnswer(
      defer(() => {
        asked++;
        const answer = new Subject<string>();
        answers.push(answer);
        return answer;
      }),
    );
  const read = (source: Observable<string>) => {
    const got: string[] = [];
    source.subscribe({ next: (value) => got.push(value), error: () => got.push('error') });
    return got;
  };

  beforeEach(() => {
    asked = 0;
    answers = [];
    jasmine.clock().install();
    jasmine.clock().mockDate(new Date('2026-12-30T10:00:00Z'));
  });
  afterEach(() => jasmine.clock().uninstall());

  it('reuse() joins a question that is still on its way, and one just answered', () => {
    const recent = make();
    const header = read(recent.ask());
    const page = read(recent.reuse());
    answers[0].next('zones');
    answers[0].complete();
    const later = read(recent.reuse());
    expect([header, page, later]).toEqual([['zones'], ['zones'], ['zones']]);
    expect(asked).toBe(1);
  });

  it('reuse() asks again after 10 seconds, and when nobody asked before', () => {
    const recent = make();
    read(recent.reuse());
    expect(asked).toBe(1);
    jasmine.clock().tick(10_001);
    read(recent.reuse());
    expect(asked).toBe(2);
  });

  it('ask() always asks the server', () => {
    const recent = make();
    read(recent.ask());
    read(recent.ask());
    expect(asked).toBe(2);
  });

  it('a failed question is not reused', () => {
    let calls = 0;
    const recent = new RecentAnswer(defer(() => (++calls === 1 ? throwError(() => new Error('offline')) : of('ok'))));
    expect(read(recent.ask())).toEqual(['error']);
    expect(read(recent.reuse())).toEqual(['ok']);
  });
});
