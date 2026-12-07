import { describe, expect, it } from 'vitest';
import { quarterForDate, rollingCalendarQuarters } from '@/lib/pipelineQuarters';

describe('pipeline quarter cards roll from today', () => {
  const nov2026 = new Date(2026, 10, 30);

  it('shows the quarter in progress and the next one, across New Year', () => {
    const p = rollingCalendarQuarters(nov2026);
    expect([p.current.label, p.next.label, p.combinedLabel]).toEqual(['Q4 2026', 'Q1 2027', 'Q4 + Q1']);
  });

  it('funnels an expected date into its quarter', () => {
    const periods = rollingCalendarQuarters(nov2026);
    expect(quarterForDate('2026-12-15', periods)).toBe('current');
    expect(quarterForDate('2027-03-31', periods)).toBe('next');
    expect(quarterForDate('2027-04-01', periods)).toBeNull();
  });
});
