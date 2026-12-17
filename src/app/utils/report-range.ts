import { HttpErrorResponse } from '@angular/common/http';
import { MAX_REPORT_DAYS } from '../models/admin-report.model';

// Days in "YYYY-MM-DD" form are compared as UTC dates: only the calendar day matters here.
const DAY_MS = 24 * 60 * 60 * 1000;

// How many days a range covers, both ends included (0 when one day is missing)
export function daysInRange(from: string, to: string): number {
  if (!from || !to) {
    return 0;
  }
  return Math.round((Date.parse(to) - Date.parse(from)) / DAY_MS) + 1;
}

// The problem with a chosen range, as a translation key (null = fine)
export function rangeProblem(from: string, to: string): string | null {
  if (!from && !to) {
    return null; // the server uses the last 30 days
  }
  if (!from || !to) {
    return 'admin.reports.needBothDays';
  }
  const days = daysInRange(from, to);
  if (days < 1) {
    return 'admin.reports.endBeforeStart';
  }
  return days > MAX_REPORT_DAYS ? 'admin.reports.rangeTooLong' : null;
}

// "scott-shop-sales-2026-12-01-to-2026-12-17.csv" (same name as the server gives)
export function reportFileName(type: string, from: string | null, to: string | null, today: string): string {
  return from && to ? `scott-shop-${type}-${from}-to-${to}.csv` : `scott-shop-${type}-${today}.csv`;
}

// The error of a file download arrives as a Blob: read it back as JSON when it is one
export async function blobErrorBody(error: unknown): Promise<unknown> {
  if (!(error instanceof HttpErrorResponse) || !(error.error instanceof Blob)) {
    return error;
  }
  try {
    return new HttpErrorResponse({
      error: JSON.parse(await error.error.text()),
      headers: error.headers,
      status: error.status,
      statusText: error.statusText,
      url: error.url ?? undefined,
    });
  } catch {
    return error;
  }
}
