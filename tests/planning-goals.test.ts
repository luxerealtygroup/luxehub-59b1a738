import { describe, expect, it, vi } from 'vitest';

vi.mock('@/integrations/supabase/client', () => ({ supabase: {} }));

import { buildPlanningGoals, loadPlanningGoals, monthsFromQuarters, planningStatusLabel } from '../src/lib/planningGoals';

const ms = (deals: (number | null)[], gci: (number | null)[]) =>
  deals.map((d, i) => ({ quarter: i + 1, deals: d, gci: gci[i] }));

const goals = [
  { agent_id: 'a', deals_needed: 11, volume_needed: '7141662', gci_goal: '142857', status: 'draft' },
  { agent_id: 'b', deals_needed: 18, volume_needed: '7326072', gci_goal: '142857', status: 'draft' },
  { agent_id: 'c', deals_needed: 17, volume_needed: '10726932', gci_goal: '214286', status: 'draft' },
  { agent_id: 'd', deals_needed: 17, volume_needed: '7225000', gci_goal: '142857', status: 'draft' },
  // Left the team: has a plan but is not a selling agent.
  { agent_id: 'gone', deals_needed: 20, volume_needed: '15000000', gci_goal: '285714', status: 'draft' },
];
const prework = [
  { agent_id: 'a', quarterly_milestones: ms([1, 4, 4, 2], [13634, 54536, 54536, 27268]) },
  { agent_id: 'b', quarterly_milestones: ms([2, 7, 6, 3], [15873, 55555.5, 47619, 23809.5]) },
  { agent_id: 'c', quarterly_milestones: ms([3, 5, 5, 4], [53572, 53572, 53572, 53572]) },
  { agent_id: 'd', quarterly_milestones: ms([3, 3, 3, 3], [35714, 35714, 35714, 35714]) },
  { agent_id: 'gone', quarterly_milestones: ms([4, 8, 7, 5], [34000, 68000, 59500, 42500]) },
];
const names = { a: 'Agent A', b: 'Agent B', c: 'Agent C', d: 'Agent D', gone: 'Former Agent', e: 'Agent E' };

describe('planning goals roll-up', () => {
  it('counts only selling agents and sums their saved plans', () => {
    const r = buildPlanningGoals({ year: 2027, sellingAgentIds: ['a', 'b', 'c', 'd'], names, goals, prework });
    expect(r.agents.map((a) => a.userId)).toEqual(['a', 'b', 'c', 'd']);
    expect(r.totals).toEqual({ deals: 63, volume: 32419666, gci: 642857 });
    expect(r.savedCount).toBe(4);
    expect(r.missing).toEqual([]);
    expect(planningStatusLabel(r)).toBe('4 of 4 agent plans saved (draft)');
  });

  it('sums quarter milestones without forcing them to match the annual total', () => {
    const r = buildPlanningGoals({ year: 2027, sellingAgentIds: ['a', 'b', 'c', 'd'], names, goals, prework });
    expect(r.quarterTotals.map((q) => q.deals)).toEqual([9, 19, 18, 12]);
    expect(r.quarterDealsTotal).toBe(58);
    expect(r.quarterDealsTotal).not.toBe(r.totals.deals);
  });

  it('keeps a selling agent with no plan blank instead of inventing zeros', () => {
    const r = buildPlanningGoals({ year: 2027, sellingAgentIds: ['a', 'e'], names, goals, prework });
    const e = r.agents.find((a) => a.userId === 'e')!;
    expect(e).toMatchObject({ hasPlan: false, deals: null, volume: null, gci: null, status: null });
    expect(e.quarters).toEqual([0, 1, 2, 3].map(() => ({ deals: null, gci: null })));
    expect(r.missing).toEqual([{ userId: 'e', name: 'Agent E' }]);
    expect(r.totals.deals).toBe(11);
    const none = buildPlanningGoals({ year: 2027, sellingAgentIds: ['e'], names, goals, prework });
    expect(none.totals).toEqual({ deals: null, volume: null, gci: null });
    expect(none.quarterDealsTotal).toBeNull();
  });

  it('leaves unfilled quarters null', () => {
    const r = buildPlanningGoals({
      year: 2027, sellingAgentIds: ['a'], names, goals,
      prework: [{ agent_id: 'a', quarterly_milestones: ms([null, null, null, null], [null, null, null, null]) }],
    });
    expect(r.quarterTotals.every((q) => q.deals === null && q.gci === null)).toBe(true);
    expect(monthsFromQuarters([null, 1, 2, 3])).toBeNull();
    expect(monthsFromQuarters([3, 3, 3, 3])!.reduce((a, b) => a + b, 0)).toBe(12);
  });

  it('returns nothing for a year that is not the planning year', async () => {
    expect(await loadPlanningGoals('org', 2026)).toBeNull();
  });
});
