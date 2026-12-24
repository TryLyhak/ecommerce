import { TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';
import Swal from 'sweetalert2';
import { startTranslations, waitUntil } from '../../testing/popup-testing';
import { translocoTesting } from '../../testing/transloco-testing';
import { AdminCustomerDetail } from '../admin/admin-customer-detail/admin-customer-detail';
import { AdminCustomerProfile } from '../models/admin-customer.model';
import { AdminCustomerService } from '../services/admin-customer.service';
import { AuthService } from '../services/auth.service';
import { showDialogError } from './dialog-error';
import { showToast } from './toast';

/**
 * Review finding SEC-1: sweetalert2 reads `title`, `html`, button texts and validation
 * messages as HTML. A name a customer typed must show as plain text and never run code.
 */
describe('Pop-ups show stored names as plain text (SEC-1)', () => {
  // The exact name from the review. window.alert is replaced by a spy, so nothing really pops up.
  const EVIL = 'Dara<img src=x onerror=alert(1)>';
  let alertSpy: jasmine.Spy;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      // Only for the customer page test: nothing is loaded or sent
      providers: [
        { provide: ActivatedRoute, useValue: { paramMap: of() } },
        { provide: AdminCustomerService, useValue: {} },
        { provide: AuthService, useValue: { hasPermission: () => true } },
      ],
    });
    startTranslations();
    alertSpy = spyOn(window, 'alert');
  });

  // Close and WAIT until the pop-up is really gone, so the next test never reads this one
  afterEach(async () => {
    Swal.close();
    await waitUntil(() => !Swal.isVisible(), 'the pop-up to close');
  });

  // The pop-up is open and shows this test's name (not a pop-up from an earlier test)
  const opened = (part: () => HTMLElement | null) =>
    waitUntil(() => Swal.isVisible() && !!part()?.textContent?.includes('Dara'), 'the pop-up with the name');

  // Gives a broken picture time to fail loading (that is when onerror would run)
  const settle = () => new Promise((resolve) => setTimeout(resolve, 300));

  const expectPlainText = async (element: Element | null) => {
    expect(element).withContext('the pop-up part').not.toBeNull();
    expect(element!.textContent).toContain(EVIL);
    expect(element!.querySelector('img')).withContext('an <img> made from the name').toBeNull();
    await settle();
    expect(alertSpy).not.toHaveBeenCalled();
  };

  it('a toast shows the name as text', async () => {
    showToast('success', EVIL);
    await opened(Swal.getTitle);
    await expectPlainText(Swal.getTitle());
  });

  it('a server error inside a pop-up shows as text', async () => {
    void Swal.fire({ titleText: 'Test', showConfirmButton: true });
    await waitUntil(() => Swal.isVisible(), 'the pop-up');
    showDialogError(EVIL);
    await opened(Swal.getValidationMessage);
    await expectPlainText(Swal.getValidationMessage());
  });

  it('the "Deactivate customer" question shows the customer name as text', async () => {
    const page = TestBed.createComponent(AdminCustomerDetail).componentInstance;
    page.customer.set({ id: 5, name: EVIL } as AdminCustomerProfile);

    page.changeStatus(false);
    await opened(Swal.getTitle);
    await expectPlainText(Swal.getTitle());
  });
});
