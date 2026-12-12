import { Pipe, PipeTransform } from '@angular/core';
import { pluralKey } from '../utils/plural';

// Picks the "one" or "other" form of a counted text (see utils/plural.ts).
// Example: {{ 'orders.itemCount' | pluralKey: n | transloco: { count: n } }}
@Pipe({ name: 'pluralKey' })
export class PluralKeyPipe implements PipeTransform {
  transform(key: string, count: number | string | null | undefined): string {
    return pluralKey(key, count);
  }
}
