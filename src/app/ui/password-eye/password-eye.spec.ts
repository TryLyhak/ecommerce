import { Type, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { ActivatedRoute, convertToParamMap, provideRouter } from '@angular/router';
import { TranslocoService } from '@jsverse/transloco';
import en from '../../../../public/i18n/en.json';
import km from '../../../../public/i18n/km.json';
import { translocoTesting } from '../../../testing/transloco-testing';
import { Account } from '../../account/account';
import { Login } from '../../login/login';
import { Register } from '../../register/register';
import { ResetPassword } from '../../reset-password/reset-password';
import { AuthService } from '../../services/auth.service';
import { CartStore } from '../../services/cart-store.service';
import { LanguageService } from '../../services/language.service';
import { PostSignIn } from '../../services/post-sign-in.service';

// The eye button, the password hint and the messages, on the four real pages
describe('Password boxes', () => {
  let page: HTMLElement;

  beforeEach(() => {
    TestBed.configureTestingModule({
      imports: [translocoTesting()],
      providers: [
        provideRouter([]),
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { user: signal({ id: 5, name: 'QA', email: 'qa@example.test', phone: null }), isLoggedIn: () => true } },
        { provide: CartStore, useValue: {} },
        { provide: PostSignIn, useValue: {} },
        { provide: LanguageService, useValue: { lang: signal('en') } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParamMap: convertToParamMap({ token: 't', email: 'qa@example.test' }) } } },
      ],
    });
  });

  afterEach(() => page?.remove());

  const open = <T>(component: Type<T>): ComponentFixture<T> => {
    const fixture = TestBed.createComponent(component);
    page = fixture.nativeElement;
    document.body.appendChild(page);
    fixture.detectChanges();
    if (component === (Account as unknown)) {
      page.querySelector<HTMLButtonElement>('#change-password-button')!.click();
      fixture.detectChanges();
    }
    return fixture;
  };
  const box = (id: string) => page.querySelector<HTMLInputElement>(`#${id}`)!;
  const ids = (id: string) => (box(id).getAttribute('aria-describedby') ?? '').split(' ').filter(Boolean);
  // What a screen reader reads after the label. "(missing)" = the id is not on the page
  const reads = (id: string) => ids(id).map((ref) => document.getElementById(ref)?.textContent?.trim() ?? '(missing)').filter(Boolean);
  const type = (id: string, value: string) => {
    box(id).value = value;
    box(id).dispatchEvent(new Event('input'));
  };
  const send = async (fixture: ComponentFixture<unknown>) => {
    [...page.querySelectorAll<HTMLFormElement>('form')].find((form) => form.querySelector('app-password-eye'))!
      .querySelector<HTMLButtonElement>('button[type="submit"]')!.click();
    fixture.detectChanges();
    await fixture.whenStable();
  };

  const pages: [string, Type<unknown>, string[]][] = [
    ['login', Login, ['login-password']],
    ['register', Register, ['register-password', 'register-confirm']],
    ['reset password', ResetPassword, ['reset-password', 'reset-confirm']],
    ['account', Account, ['pw-current', 'pw-new', 'pw-confirm']],
  ];

  for (const [name, component, boxes] of pages) {
    it(`${name}: every password box has its own eye, which changes only that box and keeps the text`, () => {
      const fixture = open(component);
      for (const id of boxes) {
        const eye = box(id).nextElementSibling!.querySelector('button')!;
        expect([eye.type, eye.getAttribute('aria-controls')]).toEqual(['button', id]);
        type(id, 'Secret123');
        eye.click();
        fixture.detectChanges();
        expect(boxes.filter((other) => box(other).type === 'text')).toEqual([id]);
        expect(eye.getAttribute('aria-label')).toBe('Hide password');
        expect(box(id).value).toBe('Secret123');
        eye.click();
        fixture.detectChanges();
        expect(box(id).type).toBe('password');
      }
    });

    it(`${name}: after an empty form, every red password box has a real message to read`, async () => {
      await send(open(component));
      for (const id of boxes) {
        expect(box(id).getAttribute('aria-invalid')).withContext(id).toBe('true');
        expect(reads(id).length).withContext(id).toBeGreaterThan(0);
        expect(reads(id)).withContext(id).not.toContain('(missing)');
      }
    });
  }

  for (const [name, component, id] of [['register', Register, 'register-password'], ['reset password', ResetPassword, 'reset-password']] as const) {
    it(`${name}: reads the rule once: first as the hint, then as the error, then as the hint again`, async () => {
      const fixture = open<unknown>(component);
      expect(reads(id)).toEqual([en.auth.passwordHint]);
      await send(fixture);
      expect(reads(id)).toEqual([en.auth.register.errors.passwordMin]);
      type(id, 'Secret123');
      fixture.detectChanges();
      await fixture.whenStable();
      expect(reads(id)).toEqual([en.auth.passwordHint]);
    });
  }

  it('register: an empty confirm box says "type it again", a different one says "do not match"', async () => {
    const fixture = open(Register);
    await send(fixture);
    expect(reads('register-confirm')).toEqual([en.auth.register.errors.confirmRequired]);
    type('register-password', 'Secret123');
    type('register-confirm', 'Secret124');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(reads('register-confirm')).toEqual([en.auth.register.errors.mismatch]);
  });

  it('account: an empty confirm box says "type it again", a different one says "do not match"', async () => {
    const fixture = open(Account);
    await send(fixture);
    expect(reads('pw-confirm')).toEqual([en.auth.register.errors.confirmRequired]);
    type('pw-new', 'Secret123');
    type('pw-confirm', 'Secret124');
    fixture.detectChanges();
    await fixture.whenStable();
    expect(reads('pw-confirm')).toEqual([en.auth.register.errors.mismatch]);
  });

  it('speaks Khmer: the eye, the hint and the error', async () => {
    const transloco = TestBed.inject(TranslocoService);
    transloco.setTranslation(km, 'km');
    transloco.setActiveLang('km');
    const fixture = open(Register);
    const eye = box('register-password').nextElementSibling!.querySelector('button')!;
    expect(eye.getAttribute('aria-label')).toBe(km.auth.showPassword);
    eye.click();
    fixture.detectChanges();
    expect(eye.getAttribute('aria-label')).toBe(km.auth.hidePassword);
    expect(reads('register-password')).toEqual([km.auth.passwordHint]);
    await send(fixture);
    expect(reads('register-confirm')).toEqual([km.auth.register.errors.confirmRequired]);
  });
});
