import { HttpErrorResponse } from '@angular/common/http';
import { blobErrorBody, daysInRange, rangeProblem, reportFileName } from './report-range';

describe('report range helpers', () => {
  it('counts the days of a range, both ends included', () => {
    expect(daysInRange('2026-12-01', '2026-12-01')).toBe(1);
    expect(daysInRange('2026-02-27', '2026-03-02')).toBe(4);
    expect(daysInRange('2025-12-10', '2026-12-10')).toBe(366);
  });

  it('finds a wrong range before asking the server', () => {
    expect(rangeProblem('', '')).toBeNull(); // the last 30 days
    expect(rangeProblem('2026-12-01', '')).toBe('admin.reports.needBothDays');
    expect(rangeProblem('2026-12-10', '2026-12-09')).toBe('admin.reports.endBeforeStart');
    expect(rangeProblem('2025-12-10', '2026-12-10')).toBeNull(); // exactly 366 days
    expect(rangeProblem('2025-12-09', '2026-12-10')).toBe('admin.reports.rangeTooLong');
  });

  it('names the file like the server does', () => {
    expect(reportFileName('sales', '2026-12-01', '2026-12-17', '2026-12-17')).toBe('scott-shop-sales-2026-12-01-to-2026-12-17.csv');
    expect(reportFileName('inventory', null, null, '2026-12-17')).toBe('scott-shop-inventory-2026-12-17.csv');
  });

  it('reads the JSON error of a file download', async () => {
    const blob = new Blob([JSON.stringify({ message: 'No', errors: { date_to: ['Too long'] } })], { type: 'application/json' });
    const read = (await blobErrorBody(new HttpErrorResponse({ error: blob, status: 422 }))) as HttpErrorResponse;

    expect(read instanceof HttpErrorResponse).toBeTrue();
    expect(read.status).toBe(422);
    expect(read.error.errors.date_to).toEqual(['Too long']);
  });
});
