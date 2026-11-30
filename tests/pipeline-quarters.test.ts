import { describe, expect, it } from 'vitest';
import { pipelineCohortYears, quarterForDate, rollingCalendarQuarters } from '@/lib/pipelineQuarters';

const labels = (now: Date, year?: number) => {
  const p = rollingCalendarQuarters(now, year);
  return [p.current.label, p.next.label, p.combinedLabel];
};

describe('pipeline quarter cards follow the selected year', () => {
  const nov2026 = new Date(2026, 10, 30);

  it('a year not yet started shows Q1 and Q2 of that year', () => {
    expect(labels(nov2026, 2027)).toEqual(['Q1 2027', 'Q2 2027', 'Q1 + Q2']);
  });

  it('the year in progress never spills into next year once Q4 has begun', () => {
    expect(labels(nov2026, 2026)).toEqual(['Q3 2026', 'Q4 2026', 'Q3 + Q4']);
  });

  it('the year in progress shows this quarter and the next', () => {
    expect(labels(new Date(2027, 0, 15), 2027)).toEqual(['Q1 2027', 'Q2 2027', 'Q1 + Q2']);
    expect(labels(new Date(2027, 4, 15), 2027)).toEqual(['Q2 2027', 'Q3 2027', 'Q2 + Q3']);
    expect(labels(new Date(2027, 7, 15), 2027)).toEqual(['Q3 2027', 'Q4 2027', 'Q3 + Q4']);
  });

  it('a finished year shows Q3 and Q4', () => {
    expect(labels(new Date(2027, 1, 1), 2026)).toEqual(['Q3 2026', 'Q4 2026', 'Q3 + Q4']);
  });

  it('without a year it still rolls from today across New Year', () => {
    expect(labels(nov2026)).toEqual(['Q4 2026', 'Q1 2027', 'Q4 + Q1']);
  });

  it('buckets a closing date into the right 2027 quarter and leaves Q4 2026 out', () => {
    const periods = rollingCalendarQuarters(nov2026, 2027);
    expect(quarterForDate('2027-03-31', periods)).toBe('current');
    expect(quarterForDate('2027-04-01', periods)).toBe('next');
    expect(quarterForDate('2026-12-15', periods)).toBeNull();
    expect(quarterForDate('2027-07-01', periods)).toBeNull();
  });

  it('counts clients entered in the year or the one before, never before 2026', () => {
    expect(pipelineCohortYears(2026)).toMatchObject({ from: 2026, to: 2026, label: '2026' });
    expect(pipelineCohortYears(2027)).toMatchObject({ from: 2026, to: 2027, label: '2026–2027' });
  });
});
