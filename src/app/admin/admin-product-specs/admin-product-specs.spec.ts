import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { translocoTesting } from '../../../testing/transloco-testing';
import { startTranslations } from '../../../testing/popup-testing';
import { environment } from '../../../environments/environment';
import { AdminProductSpecs } from './admin-product-specs';

const url = `${environment.apiUrl}/admin/products/5/specs`;

describe('AdminProductSpecs', () => {
  let http: HttpTestingController;

  const render = (specs: object[]) => {
    TestBed.configureTestingModule({
      imports: [AdminProductSpecs, translocoTesting()],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    startTranslations();
    http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(AdminProductSpecs);
    fixture.componentRef.setInput('productId', 5);
    fixture.detectChanges();
    http.expectOne(url).flush({ data: specs });
    fixture.detectChanges();
    return fixture;
  };

  afterEach(() => http.verify());

  it('loads the rows, lets staff add, move and remove, then saves the whole list in order', () => {
    const fixture = render([{ name: 'Screen', name_km: 'អេក្រង់', value: '16 inch', value_km: null }]);
    const component = fixture.componentInstance;
    expect(component.rows.length).toBe(1);

    component.addRow();
    component.rows.at(1).patchValue({ name: ' Weight ', value: '2.5 kg' });
    component.move(1, -1); // Weight first
    component.addRow();
    component.removeRow(2);
    component.save();

    const request = http.expectOne(url);
    expect(request.request.method).toBe('PUT');
    expect(request.request.body).toEqual({
      specs: [
        { name: 'Weight', name_km: null, value: '2.5 kg', value_km: null },
        { name: 'Screen', name_km: 'អេក្រង់', value: '16 inch', value_km: null },
      ],
    });
    request.flush({ data: request.request.body.specs });
    expect(component.rows.dirty).toBeFalse();
  });

  it('checks the rows before sending: required fields, repeated names, at most 30', () => {
    const fixture = render([]);
    const component = fixture.componentInstance;
    const page = fixture.nativeElement as HTMLElement;

    component.addRow();
    component.save();
    fixture.detectChanges();
    expect(page.querySelectorAll('.field-error').length).toBe(2); // name and value

    component.rows.at(0).patchValue({ name: 'Screen', value: 'a' });
    component.addRow();
    component.rows.at(1).patchValue({ name: 'SCREEN', value: 'b' });
    component.save();
    fixture.detectChanges();
    expect(page.querySelector('.form-error')?.textContent).toContain('Each specification name can be used once.');
    http.expectNone(url);

    for (let i = 0; i < 40; i++) {
      component.addRow();
    }
    expect(component.rows.length).toBe(30);
  });

  it('shows the server message when it refuses the list', () => {
    const fixture = render([{ name: 'Screen', name_km: null, value: '16 inch', value_km: null }]);
    fixture.componentInstance.save();
    http.expectOne(url).flush(
      { message: 'Invalid', errors: { specs: ['A product can have at most 30 specifications.'] } },
      { status: 422, statusText: 'Unprocessable' },
    );
    fixture.detectChanges();
    expect((fixture.nativeElement as HTMLElement).querySelector('.form-error')?.textContent).toContain('at most 30 specifications');
  });
});
