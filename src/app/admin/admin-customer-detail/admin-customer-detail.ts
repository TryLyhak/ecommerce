import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { TranslocoPipe, translate } from '@jsverse/transloco';
import { finalize } from 'rxjs';
import Swal from 'sweetalert2';
import { AdminCustomerProfile } from '../../models/admin-customer.model';
import { LocalDatePipe } from '../../pipes/local-date.pipe';
import { AdminCustomerService } from '../../services/admin-customer.service';
import { AuthService } from '../../services/auth.service';
import { apiErrorMessage } from '../../utils/api-error';
import { showToast } from '../../utils/toast';
import { AdminCustomerLoyalty } from '../admin-customer-loyalty/admin-customer-loyalty';
import { ProvinceNamePipe } from '../../pipes/province-name.pipe';
import { orderStatusTone } from '../../utils/status-tone';

@Component({
  selector: 'app-admin-customer-detail',
  host: { class: 'admin-new admin-list admin-detail' },
  imports: [CurrencyPipe, LocalDatePipe, RouterLink, TranslocoPipe, AdminCustomerLoyalty, ProvinceNamePipe],
  templateUrl: './admin-customer-detail.html',
  styleUrl: './admin-customer-detail.css',
})
export class AdminCustomerDetail {
  // Colour of the order status chips
  readonly statusTone = orderStatusTone;

  private route = inject(ActivatedRoute);
  private customerService = inject(AdminCustomerService);
  private auth = inject(AuthService);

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
      titleText: translate(active ? 'admin.customers.activateTitle' : 'admin.customers.deactivateTitle', {
        name: customer.name,
      }),
      text: translate(active ? 'admin.customers.activateText' : 'admin.customers.deactivateText'),
      icon: active ? 'question' : 'warning',
      showCancelButton: true,
      focusCancel: true, // Cancel is the safe choice for Enter
      customClass: { confirmButton: active ? '' : 'swal2-danger' },
      confirmButtonText: translate(active ? 'admin.customers.activateConfirm' : 'admin.customers.deactivateConfirm'),
      cancelButtonText: translate('common.cancel'),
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
              translate(active ? 'admin.customers.activated' : 'admin.customers.deactivatedToast'),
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
