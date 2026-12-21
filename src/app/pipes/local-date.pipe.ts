import { formatDate } from '@angular/common';
import { Pipe, PipeTransform, inject } from '@angular/core';
import { LanguageService } from '../services/language.service';

// Like Angular's date pipe, but the month and day names follow the chosen language.
// (Angular's own date pipe keeps the language the app started with.)
// Example: {{ order.created_at | localDate: 'medium' }}
// A time zone can be given too, e.g. {{ banner.starts_at | localDate: 'medium' : '+0700' }}
@Pipe({
  name: 'localDate',
  pure: false, // runs again when the language changes
})
export class LocalDatePipe implements PipeTransform {
  private language = inject(LanguageService);

  transform(value: string | number | Date | null | undefined, format = 'mediumDate', timezone?: string): string {
    if (value === null || value === undefined || value === '') {
      return '';
    }
    return formatDate(value, format, this.language.lang(), timezone);
  }
}
