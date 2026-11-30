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

import { bucketDealsByMonth, dealSide } from '@/lib/fubQuarterPipeline';

describe('pipeline views split Follow Up Boss deals by side and month', () => {
  it('reads buyer or seller from the Follow Up Boss pipeline, anything else is other', () => {
    expect(dealSide({ pipelineName: 'Buyers' })).toBe('buyer');
    expect(dealSide({ pipelineName: 'Sellers' })).toBe('seller');
    expect(dealSide({ pipelineName: 'Referrals' })).toBe('other');
    expect(dealSide({})).toBe('other');
  });

  it('puts each deal in the month of its closing date with its side, agent and stage', () => {
    const b = bucketDealsByMonth([
      deal({ id: 1, name: '1064 Mill Street', pipelineName: 'Buyers', stageName: 'Pending', projectedCloseDate: '2027-01-07', price: 440000, commissionValue: 8800, users: [{ id: 1, name: 'Kristen Schulz' }] }),
      deal({ id: 2, name: '252 Queen Street', pipelineName: 'Sellers', stageName: 'Pending', projectedCloseDate: '2027-01-14', price: 210000, commissionValue: 4200, users: [{ id: 8, name: 'Marie Zinger' }, { id: 5, name: 'Nick Dertinger' }] }),
      deal({ id: 3, name: '39869 Hwy 17', pipelineName: 'Buyers', stageName: 'Offer', projectedCloseDate: '2027-01-05', price: 254000, commissionValue: 6350 }),
      deal({ id: 4, pipelineName: 'Sellers', stageName: 'Pending' }),
    ], 2027);
    expect(b.months[0]).toMatchObject({ units: 3, buyers: 2, sellers: 1, other: 0, pending: 2, conditional: 1, gci: 19350, volume: 904000 });
    expect(b.months[0].deals.map((d) => d.name)).toEqual(['39869 Hwy 17', '1064 Mill Street', '252 Queen Street']);
    expect(b.months[0].deals[2]).toMatchObject({ agents: 'Nick Dertinger', side: 'seller', kind: 'pending', date: '2027-01-14' });
    expect(b.months.slice(1).reduce((s, m) => s + m.units, 0)).toBe(0);
    expect(b.undatedDeals).toHaveLength(1);
  });

  it('weights a small lease as a third of a unit on its own side', () => {
    const b = bucketDealsByMonth([
      deal({ id: 1, name: '12 King St lease', pipelineName: 'Buyers', stageName: 'Closed', closedDate: '2026-02-10', price: 2400, commissionValue: 1200 }),
    ], 2026);
    expect(b.months[1].buyers).toBeCloseTo(1 / 3);
    expect(b.months[1].units).toBeCloseTo(1 / 3);
  });
});
