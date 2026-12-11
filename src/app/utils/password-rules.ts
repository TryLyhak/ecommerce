import { AbstractControl, ValidationErrors, ValidatorFn, Validators } from '@angular/forms';

// The rule for a NEW password, the same as the API's Password::defaults():
// at least 8 characters, with at least one letter and one number (Khmer letters count too).
// Used by register, reset password and change password. The server checks it again.
export const newPasswordValidators: ValidatorFn[] = [
  Validators.required,
  Validators.minLength(8),
  Validators.pattern(/(?=.*\p{L})(?=.*\p{N})/u),
];

// Group-level check: the "password" and "password_confirmation" boxes must match
export function passwordsMatch(group: AbstractControl): ValidationErrors | null {
  const password = group.get('password')?.value;
  const confirmation = group.get('password_confirmation')?.value;
  return password === confirmation ? null : { passwordMismatch: true };
}
