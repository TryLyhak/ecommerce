import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DecimalPipe } from '@angular/common';
import { ActivatedRoute, ParamMap, Router } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { firstValueFrom } from 'rxjs';
import {
  DATED_REPORTS,
  MAX_REPORT_DAYS,
  MONEY_SUMMARY_KEYS,
  REPORT_TYPES,
  Report,
  ReportColumn,
  ReportRow,
  ReportType,
} from '../../models/admin-report.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminReportService } from '../../services/admin-report.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { blobErrorBody, rangeProblem, reportFileName } from '../../utils/report-range';
import { showToast } from '../../utils/toast';
import { Tabs } from '../../ui/tabs/tabs';

// Sales, orders, products, stock and customers for a range of Phnom Penh days (needs reports.view).
// Staff with reports.export can also download the whole report as a CSV file (audited).
@Component({
  selector: 'app-admin-reports',
  // The shared admin page styles (admin-shared.css, admin-list.css...: see AdminSharedStyles)
  host: { class: 'admin-new admin-list' },
  imports: [CurrencyPipe, DecimalPipe, LocalDatePipe, TranslocoPipe, Tabs],
  templateUrl: './admin-reports.html',
  styleUrl: './admin-reports.css',
})
export class AdminReports implements OnInit {
  private reportService = inject(AdminReportService);
  private auth = inject(AuthService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  readonly types = REPORT_TYPES;
  readonly maxDays = MAX_REPORT_DAYS;

  // The choices live in the address, so Back, refresh and a shared link keep them
  type = signal<ReportType>('sales');
  dateFrom = signal('');
  dateTo = signal('');

  report = signal<Report | null>(null);
  loading = signal(true);
  exporting = signal(false);
  errorMessage = signal('');
  rangeError = signal(''); // a wrong range, found before asking the server

  dated = computed(() => DATED_REPORTS.includes(this.type()));
  canExport = computed(() => this.auth.hasPermission('reports.export'));

  // The summary as a list, money values marked, in the order the server sent them
  summaryItems = computed(() =>
    Object.entries(this.report()?.summary ?? {}).map(([key, value]) => ({
      key,
      value,
      money: MONEY_SUMMARY_KEYS.includes(key),
    })),
  );

  private requestNumber = 0; // ignores an old answer when the choices change quickly

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.readChoices(params);
      this.load();
    });
  }

  // Address -> signals. Unknown values are ignored (someone may edit the address by hand).
  private readChoices(params: ParamMap): void {
    const type = params.get('type') as ReportType;
    const day = (name: string) => {
      const value = params.get(name) ?? '';
      return /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : '';
    };

    this.type.set(REPORT_TYPES.includes(type) ? type : 'sales');
    this.dateFrom.set(day('date_from'));
    this.dateTo.set(day('date_to'));
  }

  private range() {
    return this.dated() && this.dateFrom() && this.dateTo()
      ? { date_from: this.dateFrom(), date_to: this.dateTo() }
      : {};
  }

  private load(): void {
    const problem = this.dated() ? rangeProblem(this.dateFrom(), this.dateTo()) : null;
    this.rangeError.set(problem ? translate(problem, { days: this.maxDays }) : '');
    if (problem) {
      this.loading.set(false);
      this.report.set(null);
      return;
    }

    const requestNumber = ++this.requestNumber;
    this.loading.set(true);
    this.errorMessage.set('');

    this.reportService.get(this.type(), this.range()).subscribe({
      next: (report) => {
        if (requestNumber === this.requestNumber) {
          this.report.set(report);
          this.loading.set(false);
        }
      },
      error: (error) => {
        if (requestNumber === this.requestNumber) {
          this.report.set(null);
          this.errorMessage.set(apiErrorMessage(error));
          this.loading.set(false);
        }
      },
    });
  }

  // A tab or a new range: written in the address, which loads the report
  // A tab was chosen (the tabs list the same REPORT_TYPES as \"types\")
  onTab(id: string): void {
    this.choose({ type: id as ReportType });
  }

  choose(changes: { type?: ReportType; date_from?: string; date_to?: string }): void {
    const next = {
      type: changes.type ?? this.type(),
      date_from: changes.date_from ?? this.dateFrom(),
      date_to: changes.date_to ?? this.dateTo(),
    };
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        type: next.type === 'sales' ? null : next.type,
        date_from: next.date_from || null,
        date_to: next.date_to || null,
      },
    });
  }

  // Back to the default range (the last 30 days)
  resetRange(fromBox: HTMLInputElement, toBox: HTMLInputElement): void {
    fromBox.value = '';
    toBox.value = '';
    this.choose({ date_from: '', date_to: '' });
  }

  // Downloads the whole report as a CSV file (the server streams it and audits it)
  async exportCsv(): Promise<void> {
    const report = this.report();
    if (!report || this.exporting()) {
      return;
    }
    this.exporting.set(true);
    try {
      const blob = await firstValueFrom(this.reportService.export(this.type(), this.range()));
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Phnom_Penh' }).format(new Date());
      this.saveFile(blob, reportFileName(this.type(), report.date_from, report.date_to, today));
      showToast('success', translate('admin.reports.exported'));
    } catch (error) {
      showToast('error', apiErrorMessage(await blobErrorBody(error)));
    } finally {
      this.exporting.set(false);
    }
  }

  // Hands the file to the browser as a normal download
  private saveFile(blob: Blob, fileName: string): void {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url));
  }

  // Some text columns hold a code that is translated (a status, a stock state)
  textKey(column: ReportColumn, row: ReportRow): string | null {
    const value = row[column.key];
    if (column.key === 'status' && this.type() === 'orders') {
      return `orders.status.${value}`;
    }
    if (column.key === 'status') {
      return value === 'inactive' ? 'admin.reports.optionOff' : `admin.products.status.${value}`;
    }
    if (column.key === 'stock_state') {
      return `admin.reports.stockState.${value}`;
    }
    return null;
  }

  isNumber(column: ReportColumn): boolean {
    return column.kind === 'int' || column.kind === 'money';
  }
}
