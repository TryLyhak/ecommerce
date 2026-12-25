import { Component, OnInit, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, Location } from '@angular/common';
import { TranslocoPipe } from '@jsverse/transloco';
import { LocalDatePipe } from '../pipes/local-date.pipe';
import { Router, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import {
  LoyaltyInfo,
  LoyaltyTransaction,
} from '../models/loyalty.model';
import { LoyaltyService } from '../services/loyalty.service';
import { apiErrorMessage } from '../utils/api-error';

import { PluralKeyPipe } from '../pipes/plural-key.pipe';
import { loyaltyNoteKey } from '../utils/loyalty-note';
import { loyaltyTypeTone } from '../utils/status-tone';
import { PageHeader } from '../ui/page-header/page-header';
import { Breadcrumbs } from '../ui/breadcrumbs/breadcrumbs';
import { EmptyState } from '../ui/empty-state/empty-state';
import { Pagination } from '../ui/pagination/pagination';
import { LoadError } from '../ui/load-error/load-error';
import { focusMainHeading } from '../utils/focus-main-heading';
// /account/loyalty: the customer's points balance, the rules and the history
@Component({
  selector: 'app-loyalty',
  imports: [PluralKeyPipe, CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, PageHeader, Breadcrumbs, EmptyState, Pagination, LoadError],
  templateUrl: './loyalty.html',
  styleUrl: './loyalty.css',
})
export class LoyaltyPage implements OnInit {
  // The note under a row: a translated text for the shop's own notes (see loyaltyNoteKey)
  readonly noteKey = loyaltyNoteKey;
  // The colour of the type chip (the words say the type)
  readonly typeTone = loyaltyTypeTone;

  private loyaltyService = inject(LoyaltyService);
  private location = inject(Location);
  private router = inject(Router);


  // The balance card
  info = signal<LoyaltyInfo | null>(null);
  infoError = signal('');
  infoRetried = signal(false); // "Try again" was pressed (for the keyboard focus)

  // The history table
  transactions = signal<LoyaltyTransaction[]>([]);
  loading = signal(true);
  historyError = signal('');
  historyRetried = signal(false);
  page = signal(1);
  lastPage = signal(1);

  // What the balance is worth (a negative balance is worth nothing)
  balanceValue = computed(() => {
    const info = this.info();
    return info ? Math.max(0, info.balance) * info.point_value : 0;
  });

  // 100 points = $1: how many points make one dollar, for the rules text
  pointsPerDollar = computed(() => {
    const value = this.info()?.point_value ?? 0;
    return value > 0 ? Math.round(1 / value) : 0;
  });

  ngOnInit(): void {
    this.loadInfo();
    this.loadHistory();
  }

  // "Try again" for the balance card
  retryInfo(): void {
    this.infoRetried.set(true);
    this.loadInfo();
  }

  // "Try again" for the history
  retryHistory(): void {
    this.historyRetried.set(true);
    this.loadHistory();
  }

  private loadInfo(): void {
    this.infoError.set('');
    this.loyaltyService.getInfo().subscribe({
      next: (info) => {
        this.info.set(info);
        // After a "Try again" that worked, the button is gone: focus the page title
        if (this.infoRetried()) {
          this.infoRetried.set(false);
          focusMainHeading();
        }
      },
      error: (err) => this.infoError.set(apiErrorMessage(err)),
    });
  }

  loadHistory(): void {
    this.loading.set(true);
    this.historyError.set('');

    this.loyaltyService
      .getTransactions(this.page())
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => {
          this.transactions.set(response.data);
          this.lastPage.set(response.meta.last_page);
          // After a "Try again" that worked: focus the history title (the button is gone)
          if (this.historyRetried()) {
            this.historyRetried.set(false);
            setTimeout(() => {
              const title = document.getElementById('history-title');
              title?.setAttribute('tabindex', '-1');
              title?.focus();
            });
          }
        },
        error: (err) => this.historyError.set(apiErrorMessage(err)),
      });
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.lastPage()) {
      return;
    }
    this.page.set(page);
    this.loadHistory();
  }

  // Back to where the customer came from, or to the account page
  goBack(): void {
    const navigationId = history.state?.navigationId;

    if (typeof navigationId === 'number' && navigationId > 1) {
      this.location.back();
      return;
    }

    this.router.navigateByUrl('/account');
  }
}
