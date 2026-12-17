import { TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { ActivatedRoute, Router, convertToParamMap, provideRouter } from '@angular/router';
import { BehaviorSubject, Observable, of } from 'rxjs';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Report, ReportType } from '../../models/admin-report.model';
import { AdminReportService, ReportRange } from '../../services/admin-report.service';
import { AuthService } from '../../services/auth.service';
import { AdminReports } from './admin-reports';

function salesReport(overrides: Partial<Report> = {}): Report {
  return {
    type: 'sales',
    date_from: '2026-12-16',
    date_to: '2026-12-17',
    columns: [
      { key: 'date', kind: 'date' },
      { key: 'orders', kind: 'int' },
      { key: 'sales', kind: 'money' },
    ],
    rows: [
      { date: '2026-12-16', orders: 2, sales: 30 },
      { date: '2026-12-17', orders: 1, sales: 12.5 },
    ],
    truncated: false,
    summary: { orders: 3, sales: 42.5 },
    generated_at: '2026-12-17T09:00:00Z',
    ...overrides,
  };
}

describe('AdminReports page', () => {
  let asked: { type: ReportType; range: ReportRange }[];
  let exported: { type: ReportType; range: ReportRange }[];
  let query: BehaviorSubject<ReturnType<typeof convertToParamMap>>;

  const render = (options: { report?: Report; params?: Record<string, string>; canExport?: boolean; exportAnswer?: Observable<Blob> } = {}) => {
    asked = [];
    exported = [];
    query = new BehaviorSubject(convertToParamMap(options.params ?? {}));
    TestBed.configureTestingModule({
      imports: [AdminReports, translocoTesting()],
      providers: [
        provideRouter([]),
        {
          provide: AuthService,
          useValue: { hasPermission: (name: string) => name !== 'reports.export' || options.canExport !== false, user: signal(null) },
        },
        { provide: ActivatedRoute, useValue: { queryParamMap: query } },
        {
          provide: AdminReportService,
          useValue: {
            get: (type: ReportType, range: ReportRange) => {
              asked.push({ type, range });
              return of(options.report ?? salesReport());
            },
            export: (type: ReportType, range: ReportRange) => {
              exported.push({ type, range });
              return options.exportAnswer ?? of(new Blob(['csv'], { type: 'text/csv' }));
            },
          },
        },
      ],
    });
    const fixture = TestBed.createComponent(AdminReports);
    fixture.detectChanges();
    return fixture;
  };

  const text = (element: HTMLElement) => element.textContent!.replace(/\s+/g, ' ');

  it('loads the sales report for the last 30 days and shows the totals and rows', () => {
    const page = render().nativeElement as HTMLElement;

    expect(asked).toEqual([{ type: 'sales', range: {} }]);
    expect(text(page.querySelector('.summary-cards')!)).toContain('Sales $42.50');
    expect(page.querySelectorAll('.report-table tbody tr').length).toBe(2);
    expect(text(page.querySelector('.report-table thead')!)).toContain('Day');
    expect(text(page.querySelector('.report-table tbody tr')!)).toContain('$30.00');
    // The date boxes show the range the server used
    expect((page.querySelector('input[type=date]') as HTMLInputElement).value).toBe('2026-12-16');
  });

  it('reads the report type and the range from the address', () => {
    render({ params: { type: 'products', date_from: '2026-12-01', date_to: '2026-12-10' } });

    expect(asked).toEqual([{ type: 'products', range: { date_from: '2026-12-01', date_to: '2026-12-10' } }]);
  });

  it('a range that is too long is refused here, without asking the server', () => {
    const page = render({ params: { date_from: '2025-01-01', date_to: '2026-12-10' } }).nativeElement as HTMLElement;

    expect(asked).toEqual([]);
    expect(page.querySelector('[role=alert]')?.textContent).toContain('at most 366 days');
  });

  it('a tab writes the report type in the address', () => {
    const fixture = render();
    const router = TestBed.inject(Router);
    spyOn(router, 'navigate');

    const tab = [...fixture.nativeElement.querySelectorAll('.report-tabs button')].find((b: HTMLElement) => b.textContent!.includes('Inventory')) as HTMLButtonElement;
    tab.click();

    expect(router.navigate).toHaveBeenCalledWith([], jasmine.objectContaining({
      queryParams: { type: 'inventory', date_from: null, date_to: null },
    }));
  });

  it('inventory has no date boxes and translates the stock state', () => {
    const page = render({
      params: { type: 'inventory' },
      report: salesReport({
        type: 'inventory', date_from: null, date_to: null,
        columns: [{ key: 'product_name', kind: 'text' }, { key: 'status', kind: 'text' }, { key: 'stock_state', kind: 'text' }],
        rows: [{ product_name: '=Not a formula', status: 'inactive', stock_state: 'out' }],
        summary: { stock_value: 0 },
      }),
    }).nativeElement as HTMLElement;

    expect(page.querySelector('input[type=date]')).toBeNull();
    const row = text(page.querySelector('.report-table tbody tr')!);
    expect(row).toContain('Out of stock');
    expect(row).toContain('Option turned off');
    expect(row).toContain('=Not a formula'); // shown as plain text
    expect(text(page)).toContain('at the selling price');
  });

  it('the export button needs reports.export', () => {
    const page = render({ canExport: false }).nativeElement as HTMLElement;

    expect(page.querySelector('.export-button')).toBeNull();
  });

  it('export downloads the CSV of the same report and range', async () => {
    const fixture = render({ params: { date_from: '2026-12-01', date_to: '2026-12-10' } });
    const clicked: string[] = [];
    spyOn(HTMLAnchorElement.prototype, 'click').and.callFake(function (this: HTMLAnchorElement) {
      clicked.push(this.download);
    });

    await fixture.componentInstance.exportCsv();

    expect(exported).toEqual([{ type: 'sales', range: { date_from: '2026-12-01', date_to: '2026-12-10' } }]);
    expect(clicked).toEqual(['scott-shop-sales-2026-12-16-to-2026-12-17.csv']);
    expect(fixture.componentInstance.exporting()).toBeFalse();
  });
});
