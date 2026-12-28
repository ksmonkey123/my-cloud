import {Injectable, Provider} from '@angular/core';
import {
  DateAdapter,
  MAT_DATE_FORMATS,
  MatDateFormats,
  NativeDateAdapter,
  provideNativeDateAdapter
} from '@angular/material/core';

@Injectable()
export class CustomDateAdapter extends NativeDateAdapter {

  override getFirstDayOfWeek(): number {
    return 1; // Monday
  }

  override format(date: Date, displayFormat: Object): string {
    if (!this.isValid(date)) {
      throw new Error('Invalid date');
    }

    const day = String(date.getDate()).padStart(2, '0');
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const year = String(date.getFullYear());

    return `${day}.${month}.${year}`;
  }

  override parse(value: unknown, parseFormat?: unknown): Date | null {
    if (typeof value !== 'string') {
      return super.parse(value, parseFormat);
    }

    const match = /^(\d{1,2})\.(\d{1,2})\.(\d{4})$/.exec(value.trim());

    if (!match) {
      return null;
    }

    const day = Number(match[1]);
    const month = Number(match[2]);
    const year = Number(match[3]);

    const date = this.createDate(year, month - 1, day);

    // Reject invalid dates such as 31.02.2026.
    return date.getDate() === day &&
    date.getMonth() === month - 1 &&
    date.getFullYear() === year
      ? date
      : null;
  }
}

const CUSTOM_DATE_FORMATS: MatDateFormats = {
  parse: {
    dateInput: 'DD.MM.YYYY',
  },
  display: {
    dateInput: 'DD.MM.YYYY',
    monthYearLabel: 'MMM YYYY',
    dateA11yLabel: 'DD.MM.YYYY',
    monthYearA11yLabel: 'MMMM YYYY',
  },
};

export function provideDateAdapters(): Provider[] {
  return [
    provideNativeDateAdapter(),
    {provide: DateAdapter, useClass: CustomDateAdapter},
    {provide: MAT_DATE_FORMATS, useValue: CUSTOM_DATE_FORMATS},
  ]
}
