export interface CalendarQuarter {
  quarter: 1 | 2 | 3 | 4;
  year: number;
  label: string;
  start: string;
  end: string;
}

const ymd = (year: number, month: number, day: number) =>
  `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;

export function calendarQuarter(year: number, quarter: 1 | 2 | 3 | 4): CalendarQuarter {
  const startMonth = (quarter - 1) * 3 + 1;
  const endMonth = quarter * 3;
  const endDay = new Date(year, endMonth, 0).getDate();
  return {
    quarter,
    year,
    label: `Q${quarter} ${year}`,
    start: ymd(year, startMonth, 1),
    end: ymd(year, endMonth, endDay),
  };
}

/**
 * The two quarters the pipeline cards show.
 * Without `year`: the quarter in progress and the one after it (may cross into next year).
 * With `year`: both quarters stay inside that year —
 *  - a year not yet started: Q1 + Q2
 *  - the year in progress: this quarter + the next, or Q3 + Q4 once Q4 has begun
 *  - a finished year: Q3 + Q4
 */
export function rollingCalendarQuarters(now = new Date(), year?: number) {
  const todayQuarter = (Math.floor(now.getMonth() / 3) + 1) as 1 | 2 | 3 | 4;
  let current: CalendarQuarter;
  let next: CalendarQuarter;
  if (year == null) {
    current = calendarQuarter(now.getFullYear(), todayQuarter);
    next = todayQuarter === 4
      ? calendarQuarter(now.getFullYear() + 1, 1)
      : calendarQuarter(now.getFullYear(), (todayQuarter + 1) as 1 | 2 | 3 | 4);
  } else {
    const thisYear = now.getFullYear();
    const first = (year > thisYear ? 1 : year < thisYear ? 3 : Math.min(todayQuarter, 3)) as 1 | 2 | 3;
    current = calendarQuarter(year, first);
    next = calendarQuarter(year, (first + 1) as 2 | 3 | 4);
  }
  return {
    current,
    next,
    combinedLabel: `Q${current.quarter} + Q${next.quarter}`,
  };
}

/** Pipeline clients entered before this year are left out of the quarter cards. */
export const PIPELINE_COHORT_FIRST_YEAR = 2026;

/**
 * Which entry years count toward a year's quarter cards: the year itself and the one before it
 * (a deal closing early in a year is usually entered late the year before), never earlier than
 * the first cohort year.
 */
export function pipelineCohortYears(year: number) {
  const from = Math.min(year, Math.max(PIPELINE_COHORT_FIRST_YEAR, year - 1));
  return { from, to: year, label: from === year ? `${year}` : `${from}–${year}` };
}

export function quarterForDate(value: string, periods: ReturnType<typeof rollingCalendarQuarters>) {
  const date = value.slice(0, 10);
  if (date >= periods.current.start && date <= periods.current.end) return 'current' as const;
  if (date >= periods.next.start && date <= periods.next.end) return 'next' as const;
  return null;
}
