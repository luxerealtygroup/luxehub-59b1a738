/**
 * Read-only bridge from the Business Planning tabs to the Goals screens.
 * Nothing here writes, and nothing is invented: a figure an agent has not
 * saved stays null so the screens can show "—" or "No plan saved".
 */
import { supabase } from '@/integrations/supabase/client';
import { PLAN_YEAR, GoalStatus } from '@/lib/planning2027';

export interface PlanningQuarter { deals: number | null; gci: number | null }

export interface PlanningAgentGoal {
  userId: string;
  name: string;
  hasPlan: boolean;
  deals: number | null;
  volume: number | null;
  gci: number | null;
  status: GoalStatus | null;
  /** Always four entries, Q1..Q4. */
  quarters: PlanningQuarter[];
}

export interface PlanningGoalsResult {
  year: number;
  /** Selling agents only, in name order. */
  agents: PlanningAgentGoal[];
  totals: { deals: number | null; volume: number | null; gci: number | null };
  quarterTotals: PlanningQuarter[];
  /** Sum of the four quarter deal totals; null when no agent filled any in. */
  quarterDealsTotal: number | null;
  /** Selling agents with no saved plan. */
  missing: { userId: string; name: string }[];
  savedCount: number;
  sellingCount: number;
}

export interface PlanningGoalInput {
  agent_id: string;
  deals_needed: number | string | null;
  volume_needed: number | string | null;
  gci_goal: number | string | null;
  status: string | null;
}
export interface PlanningPreworkInput { agent_id: string; quarterly_milestones: unknown }

const num = (v: unknown): number | null => {
  if (v === null || v === undefined || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
};

/** Adds values, but stays null when every value is missing. */
const sumOrNull = (values: (number | null)[]): number | null => {
  const present = values.filter((v): v is number => v !== null);
  return present.length ? present.reduce((a, b) => a + b, 0) : null;
};

const emptyQuarters = (): PlanningQuarter[] => [0, 1, 2, 3].map(() => ({ deals: null, gci: null }));

export function parseQuarters(milestones: unknown): PlanningQuarter[] {
  const out = emptyQuarters();
  if (!Array.isArray(milestones)) return out;
  for (const m of milestones as Record<string, unknown>[]) {
    const q = Number(m?.quarter);
    if (q >= 1 && q <= 4) out[q - 1] = { deals: num(m.deals), gci: num(m.gci) };
  }
  return out;
}

export function toAgentGoal(
  userId: string,
  name: string,
  goal: PlanningGoalInput | null | undefined,
  prework: PlanningPreworkInput | null | undefined,
): PlanningAgentGoal {
  return {
    userId,
    name,
    hasPlan: !!goal,
    deals: goal ? num(goal.deals_needed) : null,
    volume: goal ? num(goal.volume_needed) : null,
    gci: goal ? num(goal.gci_goal) : null,
    status: goal ? ((goal.status as GoalStatus) ?? null) : null,
    quarters: goal ? parseQuarters(prework?.quarterly_milestones) : emptyQuarters(),
  };
}

/** Pure roll-up: selling agents only, sums of what was saved, nothing filled in. */
export function buildPlanningGoals(input: {
  year: number;
  sellingAgentIds: string[];
  names: Record<string, string | null | undefined>;
  goals: PlanningGoalInput[];
  prework: PlanningPreworkInput[];
}): PlanningGoalsResult {
  const goalBy = new Map(input.goals.map((g) => [g.agent_id, g]));
  const preBy = new Map(input.prework.map((p) => [p.agent_id, p]));
  const ids = Array.from(new Set(input.sellingAgentIds));
  const agents = ids
    .map((id) => toAgentGoal(id, input.names[id] || 'Unknown', goalBy.get(id), preBy.get(id)))
    .sort((a, b) => a.name.localeCompare(b.name));
  const saved = agents.filter((a) => a.hasPlan);
  const quarterTotals = [0, 1, 2, 3].map((q) => ({
    deals: sumOrNull(saved.map((a) => a.quarters[q].deals)),
    gci: sumOrNull(saved.map((a) => a.quarters[q].gci)),
  }));
  return {
    year: input.year,
    agents,
    totals: {
      deals: sumOrNull(saved.map((a) => a.deals)),
      volume: sumOrNull(saved.map((a) => a.volume)),
      gci: sumOrNull(saved.map((a) => a.gci)),
    },
    quarterTotals,
    quarterDealsTotal: sumOrNull(quarterTotals.map((q) => q.deals)),
    missing: agents.filter((a) => !a.hasPlan).map((a) => ({ userId: a.userId, name: a.name })),
    savedCount: saved.length,
    sellingCount: agents.length,
  };
}

/** "4 of 4 agent plans saved (draft)" — mixed statuses are spelled out. */
export function planningStatusLabel(result: PlanningGoalsResult): string {
  const counts = new Map<string, number>();
  result.agents.filter((a) => a.hasPlan).forEach((a) => {
    const s = a.status || 'draft';
    counts.set(s, (counts.get(s) || 0) + 1);
  });
  const detail = counts.size === 1
    ? Array.from(counts.keys())[0]
    : Array.from(counts.entries()).map(([s, c]) => `${c} ${s}`).join(', ');
  return `${result.savedCount} of ${result.sellingCount} agent plans saved${detail ? ` (${detail})` : ''}`;
}

/**
 * Twelve monthly figures from four quarter figures, each quarter split evenly
 * over its three months. Returns null unless all four quarters were filled in.
 */
export function monthsFromQuarters(quarters: (number | null)[]): number[] | null {
  if (quarters.length !== 4 || quarters.some((q) => q === null)) return null;
  return Array.from({ length: 12 }, (_, m) => (quarters[Math.floor(m / 3)] as number) / 3);
}

/** Team roll-up for the planning year; null for any other year. */
export async function loadPlanningGoals(orgId: string | null | undefined, year: number): Promise<PlanningGoalsResult | null> {
  if (year !== PLAN_YEAR || !orgId) return null;
  const { data: settings, error: settingsError } = await supabase
    .from('planning_settings')
    .select('selling_agent_ids')
    .eq('org_id', orgId)
    .eq('plan_year', year)
    .maybeSingle();
  if (settingsError) throw settingsError;
  const sellingAgentIds = ((settings?.selling_agent_ids as string[] | null) ?? []).filter(Boolean);
  if (sellingAgentIds.length === 0) {
    return buildPlanningGoals({ year, sellingAgentIds: [], names: {}, goals: [], prework: [] });
  }
  const [goals, prework, profiles] = await Promise.all([
    supabase.from('planning_goals').select('agent_id, deals_needed, volume_needed, gci_goal, status')
      .eq('org_id', orgId).eq('plan_year', year).in('agent_id', sellingAgentIds),
    supabase.from('planning_prework').select('agent_id, quarterly_milestones')
      .eq('org_id', orgId).eq('plan_year', year).in('agent_id', sellingAgentIds),
    supabase.from('profiles').select('id, full_name').in('id', sellingAgentIds),
  ]);
  if (goals.error) throw goals.error;
  if (prework.error) throw prework.error;
  if (profiles.error) throw profiles.error;
  const names: Record<string, string | null> = {};
  (profiles.data ?? []).forEach((p) => { names[p.id] = p.full_name; });
  return buildPlanningGoals({
    year,
    sellingAgentIds,
    names,
    goals: (goals.data ?? []) as PlanningGoalInput[],
    prework: (prework.data ?? []) as PlanningPreworkInput[],
  });
}

/** One agent's own plan for the planning year (selling or not); null when there is none. */
export async function loadAgentPlanningGoal(userId: string | null | undefined, year: number): Promise<PlanningAgentGoal | null> {
  if (year !== PLAN_YEAR || !userId) return null;
  const [goal, prework] = await Promise.all([
    supabase.from('planning_goals').select('agent_id, deals_needed, volume_needed, gci_goal, status')
      .eq('agent_id', userId).eq('plan_year', year).maybeSingle(),
    supabase.from('planning_prework').select('agent_id, quarterly_milestones')
      .eq('agent_id', userId).eq('plan_year', year).maybeSingle(),
  ]);
  if (goal.error) throw goal.error;
  if (!goal.data) return null;
  return toAgentGoal(userId, '', goal.data as PlanningGoalInput, (prework.data as PlanningPreworkInput | null) ?? null);
}

export interface PlanBreakdown {
  /** Twelve months, Jan..Dec. */
  months: { deals: number; gci: number; volume: number }[];
  /** True when all four quarters carry a deals figure. */
  hasQuarterDeals: boolean;
  hasQuarterGci: boolean;
  /** Quarter sums exactly as the agent entered them — never rescaled to the annual figure. */
  quarterDealsTotal: number | null;
  quarterGciTotal: number | null;
}

/**
 * Monthly breakdown for one agent's plan: each quarter's deals and GCI are split
 * evenly over its three months, exactly as planned (no rescaling to the annual
 * total). Without a quarter plan the annual figure is split evenly. Volume has
 * no quarter plan, so it is always an even split of the annual volume.
 */
export function planBreakdown(plan: PlanningAgentGoal): PlanBreakdown {
  const qDeals = monthsFromQuarters(plan.quarters.map((q) => q.deals));
  const qGci = monthsFromQuarters(plan.quarters.map((q) => q.gci));
  const volume = Math.max(0, Math.round(plan.volume ?? 0));
  const base = Math.floor(volume / 12);
  return {
    months: Array.from({ length: 12 }, (_, m) => ({
      deals: qDeals ? qDeals[m] : (plan.deals ?? 0) / 12,
      gci: qGci ? qGci[m] : (plan.gci ?? 0) / 12,
      volume: base + (m < volume % 12 ? 1 : 0),
    })),
    hasQuarterDeals: !!qDeals,
    hasQuarterGci: !!qGci,
    quarterDealsTotal: qDeals ? plan.quarters.reduce((s, q) => s + (q.deals as number), 0) : null,
    quarterGciTotal: qGci ? plan.quarters.reduce((s, q) => s + (q.gci as number), 0) : null,
  };
}
