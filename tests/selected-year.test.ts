import { describe, expect, it } from 'vitest';
import {
  AVAILABLE_YEARS, DEFAULT_YEAR, SELECTED_YEAR_FALLBACK, SELECTED_YEAR_STORAGE_KEY,
  readStoredYear, yearAsOf, yearCurrentMonthIndex, yearElapsedFraction, yearMonthsElapsed,
} from '../src/hooks/useSelectedYear';

const NOV_30_2026 = new Date(2026, 10, 30, 12, 0, 0);

describe('selected year', () => {
  it('defaults to 2027 and offers 2027 then 2026', () => {
    expect(DEFAULT_YEAR).toBe(2027);
    expect([...AVAILABLE_YEARS]).toEqual([2027, 2026]);
    expect(SELECTED_YEAR_STORAGE_KEY).toBe('luxehub.selectedYear');
  });

  it('gives 2027 to anything rendered outside the provider', () => {
    expect(SELECTED_YEAR_FALLBACK.year).toBe(2027);
    expect(() => SELECTED_YEAR_FALLBACK.setYear(2026)).not.toThrow();
  });

  it('keeps a stored 2026 and ignores stored years that are not offered', () => {
    expect(readStoredYear('2026')).toBe(2026);
    expect(readStoredYear('2025')).toBe(2027);
    expect(readStoredYear('abc')).toBe(2027);
    expect(readStoredYear('')).toBe(2027);
    expect(readStoredYear(null)).toBe(2027);
  });

  it('measures the current calendar year to today, unchanged', () => {
    expect(yearAsOf(2026, NOV_30_2026)).toBe(NOV_30_2026);
    expect(yearMonthsElapsed(2026, NOV_30_2026)).toBe(11);
    expect(yearCurrentMonthIndex(2026, NOV_30_2026)).toBe(10);
  });

  it('treats a future year as not started: nothing elapsed, no NaN', () => {
    expect(yearElapsedFraction(2027, NOV_30_2026)).toBe(0);
    expect(yearMonthsElapsed(2027, NOV_30_2026)).toBe(0);
    expect(yearCurrentMonthIndex(2027, NOV_30_2026)).toBe(-1);
    const asOf = yearAsOf(2027, NOV_30_2026);
    expect([asOf.getFullYear(), asOf.getMonth(), asOf.getDate()]).toEqual([2027, 0, 1]);
  });

  it('treats a past year as complete', () => {
    const jan2027 = new Date(2027, 0, 15);
    expect(yearElapsedFraction(2026, jan2027)).toBe(1);
    expect(yearMonthsElapsed(2026, jan2027)).toBe(12);
    expect(yearCurrentMonthIndex(2026, jan2027)).toBe(12);
    const asOf = yearAsOf(2026, jan2027);
    expect([asOf.getFullYear(), asOf.getMonth(), asOf.getDate()]).toEqual([2026, 11, 31]);
  });
});
