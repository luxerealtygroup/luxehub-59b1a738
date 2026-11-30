import { describe, expect, it, vi } from 'vitest';

vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));

import { bucketDealsByQuarter } from '@/lib/fubQuarterPipeline';

const deal = (over: Record<string, unknown>) => ({ id: Math.random(), name: 'Deal', price: 500000, commissionValue: 10000, ...over });

describe('quarter cards count Follow Up Boss deals by closing date', () => {
  it('puts pending and conditional deals in the quarter of their expected closing', () => {
    const b = bucketDealsByQuarter([
      deal({ id: 1, stageName: 'Pending', projectedCloseDate: '2027-01-07', price: 440000, commissionValue: 8800 }),
      deal({ id: 2, stageName: 'Pending', projectedCloseDate: '2027-01-14', price: 210000, commissionValue: 4200 }),
      deal({ id: 3, stageName: 'Offer', projectedCloseDate: '2027-01-05', price: 254000, commissionValue: 6350 }),
      deal({ id: 4, stageName: 'Pending', projectedCloseDate: '2027-05-02', price: 600000, commissionValue: 12000 }),
    ], 2027);
    expect(b.quarters[0]).toMatchObject({ units: 3, pending: 2, conditional: 1, closed: 0, volume: 904000, gci: 19350 });
    expect(b.quarters[1]).toMatchObject({ units: 1, pending: 1, volume: 600000, gci: 12000 });
    expect(b.quarters[3].units).toBe(0);
  });

  it('puts a closed deal in the quarter of its sold date and only in that year', () => {
    const b = bucketDealsByQuarter([
      deal({ id: 1, stageName: 'Closed', closedDate: '2026-08-15' }),
      deal({ id: 2, stageName: 'Closed', closedDate: '2025-08-15' }),
    ], 2026);
    expect(b.quarters[2]).toMatchObject({ units: 1, closed: 1 });
    expect(b.quarters.reduce((s, q) => s + q.units, 0)).toBe(1);
  });

  it('leaves deals with no closing date out of every quarter and counts them', () => {
    const b = bucketDealsByQuarter([deal({ id: 1, stageName: 'Pending' })], 2027);
    expect(b.undated).toBe(1);
    expect(b.quarters.reduce((s, q) => s + q.units, 0)).toBe(0);
  });

  it('never counts other stages, and counts a repeated deal once', () => {
    const pending = deal({ id: 9, stageName: 'Pending', projectedCloseDate: '2027-02-01' });
    const b = bucketDealsByQuarter([
      pending,
      pending,
      deal({ id: 10, stageName: 'Active Listing', projectedCloseDate: '2027-02-01' }),
    ], 2027);
    expect(b.quarters[0].units).toBe(1);
    expect(b.otherStage).toBe(1);
  });
});
