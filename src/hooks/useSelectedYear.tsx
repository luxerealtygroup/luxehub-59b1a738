import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from 'react';

/** The front-facing reporting year. Earlier years stay reachable from the header dropdown. */
export const DEFAULT_YEAR = 2027;
/** Newest first. */
export const AVAILABLE_YEARS: readonly number[] = [2027, 2026];
export const SELECTED_YEAR_STORAGE_KEY = 'luxehub.selectedYear';

export interface SelectedYearValue {
  year: number;
  setYear: (year: number) => void;
  availableYears: readonly number[];
}

/** Used when a component renders outside the provider, so it gets the default year instead of crashing. */
export const SELECTED_YEAR_FALLBACK: SelectedYearValue = {
  year: DEFAULT_YEAR,
  setYear: () => {},
  availableYears: AVAILABLE_YEARS,
};

/** Stored choice, or the default when nothing valid is stored. */
export function readStoredYear(raw: string | null | undefined): number {
  const parsed = Number(raw);
  return raw != null && raw !== '' && AVAILABLE_YEARS.includes(parsed) ? parsed : DEFAULT_YEAR;
}

const SelectedYearContext = createContext<SelectedYearValue>(SELECTED_YEAR_FALLBACK);

export function SelectedYearProvider({ children }: { children: ReactNode }) {
  const [year, setYearState] = useState<number>(() => {
    try { return readStoredYear(window.localStorage.getItem(SELECTED_YEAR_STORAGE_KEY)); } catch { return DEFAULT_YEAR; }
  });
  const setYear = useCallback((next: number) => {
    if (!AVAILABLE_YEARS.includes(next)) return;
    setYearState(next);
    try { window.localStorage.setItem(SELECTED_YEAR_STORAGE_KEY, String(next)); } catch { /* storage unavailable */ }
  }, []);
  const value = useMemo(() => ({ year, setYear, availableYears: AVAILABLE_YEARS }), [year, setYear]);
  return <SelectedYearContext.Provider value={value}>{children}</SelectedYearContext.Provider>;
}

export function useSelectedYear(): SelectedYearValue {
  return useContext(SelectedYearContext);
}

/**
 * The "as of" moment for year-to-date and pace math in a given reporting year:
 *  - a past year is complete, so it is measured to Dec 31 of that year
 *  - the current calendar year is measured to today (unchanged behaviour)
 *  - a future year has not started, so it is measured at Jan 1 (nothing elapsed)
 */
export function yearAsOf(year: number, now: Date = new Date()): Date {
  const thisYear = now.getFullYear();
  if (year < thisYear) return new Date(year, 11, 31, 23, 59, 59, 999);
  if (year > thisYear) return new Date(year, 0, 1, 0, 0, 0, 0);
  return now;
}

/** Share of the year elapsed, 0..1. 1 for a past year, 0 for a future year. Never NaN. */
export function yearElapsedFraction(year: number, now: Date = new Date()): number {
  const thisYear = now.getFullYear();
  if (year < thisYear) return 1;
  if (year > thisYear) return 0;
  const start = new Date(year, 0, 1).getTime();
  const end = new Date(year + 1, 0, 1).getTime();
  return Math.min(1, Math.max(0, (now.getTime() - start) / (end - start)));
}

/** Whole months elapsed in the year, 0..12 (counts the month in progress, as the app always has). */
export function yearMonthsElapsed(year: number, now: Date = new Date()): number {
  const thisYear = now.getFullYear();
  if (year < thisYear) return 12;
  if (year > thisYear) return 0;
  return now.getMonth() + 1;
}

/** Index (0-11) of the month in progress: 12 for a past year (every month is done), -1 for a future year. */
export function yearCurrentMonthIndex(year: number, now: Date = new Date()): number {
  const thisYear = now.getFullYear();
  if (year < thisYear) return 12;
  if (year > thisYear) return -1;
  return now.getMonth();
}
