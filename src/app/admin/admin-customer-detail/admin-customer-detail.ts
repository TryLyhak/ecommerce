import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe, DatePipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminCustomerProfile } from '../../models/admin-customer.model';
import {
  ORDER_STATUS_LABELS,
  PAYMENT_METHOD_LABELS,
  PAYMENT_STATUS_LABELS,
} from '../../models/order.model';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { AdminCustomerLoyalty } from '../admin-customer-loyalty/admin-customer-loyalty';

@Component({
  selector: 'app-admin-customer-detail',
  imports: [CurrencyPipe, DatePipe, RouterLink, AdminCustomerLoyalty],
  templateUrl: './admin-customer-detail.html',
  styleUrl: './admin-customer-detail.css',
})
export class AdminCustomerDetail {
  private route = inject(ActivatedRoute);
  private customerService = inject(AdminCustomerService);
  private auth = inject(AuthService);

  // Friendly texts for the screen
  readonly statusLabels = ORDER_STATUS_LABELS;
  readonly paymentLabels = PAYMENT_STATUS_LABELS;
  readonly methodLabels = PAYMENT_METHOD_LABELS;

  // What this person may do (the API checks every action again)
  readonly canChangeStatus = computed(() =>
    this.auth.hasPermission('customers.update'),
  );
  readonly canOpenOrders = computed(() =>
    this.auth.hasPermission('orders.view'),
  );

  // Signals: the template updates automatically when they change
  customer = signal<AdminCustomerProfile | null>(null);
  loading = signal(true);
  notFound = signal(false);
  errorMessage = signal('');
  busy = signal(false); // true while a status change is being sent

  ngOnInit(): void {
    this.route.paramMap.subscribe((params) => {
      const id = Number(params.get('id'));

      if (!Number.isInteger(id) || id < 1) {
        this.notFound.set(true);
        this.loading.set(false);
        return;
      }

      this.load(id, true);
    });
  }

  private load(id: number, showLoading: boolean): void {
    if (showLoading) {
      this.loading.set(true);
    }
    this.notFound.set(false);
    this.errorMessage.set('');

    this.customerService
      .get(id)
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (customer) => this.customer.set(customer),
        error: (err) => {
          // The API answers 404 for an unknown id and for a staff account
          if (err instanceof HttpErrorResponse && err.status === 404) {
            this.notFound.set(true);
          } else {
            this.errorMessage.set(apiErrorMessage(err));
          }
        },
      });
  }

  // The loyalty card saved an adjustment: show the new balance in the Figures card too
  onBalanceChanged(balance: number): void {
    this.customer.update((customer) =>
      customer ? { ...customer, loyalty_balance: balance } : customer,
    );
  }

  // Activate or deactivate the account
  changeStatus(active: boolean): void {
    const customer = this.customer();
    if (!customer || this.busy()) {
      return;
    }

    Swal.fire({
      title: active
        ? `Activate ${customer.name}?`
        : `Deactivate ${customer.name}?`,
      text: active
        ? 'The customer will be able to sign in again.'
        : 'The customer will be signed out everywhere at once, and cannot sign in until you activate the account again. Their orders are not changed. Handle any open orders from the Orders page.',
      icon: active ? 'question' : 'warning',
      showCancelButton: true,
      confirmButtonColor: active ? undefined : '#d33',
      confirmButtonText: active ? 'Yes, activate' : 'Yes, deactivate',
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.busy.set(true);

      this.customerService
        .setActive(customer.id, active)
        .pipe(finalize(() => this.busy.set(false)))
        .subscribe({
          next: () => {
            showToast(
              'success',
              active ? 'Account activated' : 'Account deactivated',
            );
            this.load(customer.id, false);
          },
          error: (err) => {
            showToast('error', apiErrorMessage(err));
            this.load(customer.id, false);
          },
        });
    });
  }
}
