import { useSelectedYear } from '@/hooks/useSelectedYear';
import { useEffect, useState } from 'react';
import { applyAnnualVolume } from '@/lib/goalVolume';
import { loadAgentPlanningGoal, planBreakdown, PlanningAgentGoal } from '@/lib/planningGoals';
import { Link } from 'react-router-dom';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/hooks/useAuth';
import { useViewAsAgent } from '@/hooks/useViewAsAgent';
import { useHasFUB } from '@/hooks/useHasFUB';
import { useUserRole } from '@/hooks/useUserRole';
import { useFubDealMetrics } from '@/hooks/useFubDealMetrics';
import { DebugMetricsPanel } from '@/components/DebugMetricsPanel';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Progress } from '@/components/ui/progress';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Target, TrendingUp, DollarSign, Home, Edit2, Calendar } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { formatCurrency, formatNumber } from '@/lib/utils';
import { logAgentGoalChanges, fetchAgentGoalAudit, AgentGoalAuditEntry, AGENT_GOAL_FIELD_LABELS } from '@/lib/agentGoalAudit';

interface AnnualGoals {
  id?: string;
  volume_goal: number;
  deals_goal: number;
  gci_goal: number;
  avg_sale_price: number;
  commission_rate: number;
  split_percent: number;
  fallout_rate: number;
}

interface ActualMetrics {
  deals_closed: number;
  deals_pending: number;
  gci_earned: number;
  gci_pending: number;
}

interface MonthlyGoal {
  volume?: number;
  deals: number;
  gci: number;
  focus?: string;
  target?: string;
}

interface FourOneOneMonthlyGoal {
  month: number;
  focus: string;
  target: string;
}

const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const quarterNames = ['Q1 (Jan-Mar)', 'Q2 (Apr-Jun)', 'Q3 (Jul-Sep)', 'Q4 (Oct-Dec)'];

const createDefaultMonthlyGoals = (dealsGoal: number, gciGoal: number): MonthlyGoal[] => {
  return monthNames.map(() => ({
    deals: dealsGoal / 12,
    gci: gciGoal / 12,
    focus: '',
    target: ''
  }));
};

/** The real reason a save failed, for the on-screen message. */
const errorText = (err: unknown): string => {
  const e = err as { message?: string; details?: string; hint?: string } | null;
  return [e?.message, e?.details, e?.hint].filter(Boolean).join(' — ') || String(err);
};

const sumOf = (months: MonthlyGoal[], key: 'volume' | 'deals' | 'gci') =>
  months.reduce((sum, m) => sum + (Number(m[key]) || 0), 0);

/** A saved breakdown that lost its deals or GCI (all zero) is shown spread evenly from the annual goal. */
const fillEmptyFromAnnual = (months: MonthlyGoal[], deals: number, gci: number): MonthlyGoal[] => {
  const needDeals = deals > 0 && sumOf(months, 'deals') === 0;
  const needGci = gci > 0 && sumOf(months, 'gci') === 0;
  if (!needDeals && !needGci) return months;
  return months.map((m) => ({ ...m, deals: needDeals ? deals / 12 : m.deals, gci: needGci ? gci / 12 : m.gci }));
};

const formatDeals = (value: number) => formatNumber(value, Number.isInteger(Math.round(value * 10) / 10) ? 0 : 1);

const Goals = () => {
  const { user } = useAuth();
  const { isViewingAsAgent, effectiveUserId, viewingAgentName, effectiveFubUserId } = useViewAsAgent();
  const { hasFUB } = useHasFUB();
  const { isAdmin } = useUserRole();
  const { toast } = useToast();
  // Owners/admins may set goals for the agent they are viewing; plain agents only their own.
  const isReadOnly = isViewingAsAgent && !isAdmin;
  // Year being viewed — shared with the header's year dropdown, so both stay in step.
  const { year: selectedYear, setYear: setSelectedYear, availableYears } = useSelectedYear();
  const currentYear = selectedYear;
  const queryUserId = effectiveUserId; // Use effective user for all READ queries
  const targetUserId = effectiveUserId; // Goals always save against the agent being viewed
  const editingOnBehalf = !!user && targetUserId !== user.id;

  // ── Shared metrics hook (single source of truth) ──
  const { metrics: actualMetrics, debugInfo, loading: metricsLoading } = useFubDealMetrics({
    userId: queryUserId,
    fubUserId: effectiveFubUserId,
    year: selectedYear,
    hasFUB,
    agentName: viewingAgentName,
  });

  const [loading, setLoading] = useState(true);
  const [showSetup, setShowSetup] = useState(false);
  const [breakdownView, setBreakdownView] = useState<'monthly' | 'quarterly'>('monthly');
  const [editingMonth, setEditingMonth] = useState<number | null>(null);
  const [editingQuarter, setEditingQuarter] = useState<number | null>(null);
  
  const [annualGoals, setAnnualGoals] = useState<AnnualGoals>({
    volume_goal: 0,
    deals_goal: 0,
    gci_goal: 0,
    avg_sale_price: 350000,
    commission_rate: 3,
    split_percent: 70,
    fallout_rate: 50
  });
  
  const [monthlyGoals, setMonthlyGoals] = useState<MonthlyGoal[]>(
    createDefaultMonthlyGoals(0, 0)
  );
  const [planRowId, setPlanRowId] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);
  // Set when the agent on screen has a Business Planning row for this year: deals, volume and GCI
  // then always come from that plan (read-only here), whatever older goal rows say.
  const [planSource, setPlanSource] = useState<PlanningAgentGoal | null>(null);
  const [auditEntries, setAuditEntries] = useState<AgentGoalAuditEntry[]>([]);
  
  const [formData, setFormData] = useState({
    volume_goal: '',
    deals_goal: '',
    gci_goal: '',
    avg_sale_price: '350000',
    commission_rate: '3',
    split_percent: '70',
    fallout_rate: '50'
  });


  /**
   * Store the monthly breakdown and planning assumptions in the database,
   * against the agent whose goals are on screen (never the admin viewing them).
   */
  /** Writes the plan row for the agent and year on screen; throws with the real reason on any failure. */
  const writePlan = async (payload: Record<string, unknown>, knownRowId: string | null): Promise<string> => {
    if (!user) throw new Error('You are signed out. Sign in again, then save.');
    if (!targetUserId) throw new Error('No agent is selected to save goals for.');
    let rowId = knownRowId;
    if (!rowId) {
      // Never assume a row exists (or not) for this year: look first.
      const { data: existing, error: findError } = await supabase
        .from('production_goals')
        .select('id')
        .eq('user_id', targetUserId)
        .eq('year', currentYear)
        .maybeSingle();
      if (findError) throw findError;
      rowId = existing?.id ?? null;
    }
    if (rowId) {
      const { data, error } = await supabase.from('production_goals').update(payload).eq('id', rowId).select('id');
      if (error) throw error;
      if (!data || data.length === 0) throw new Error(`${currentYear} goal plan: not allowed or row not found.`);
      return rowId;
    }
    const { data, error } = await supabase
      .from('production_goals')
      .insert({ user_id: targetUserId, year: currentYear, ...payload })
      .select('id');
    if (error) throw error;
    if (!data || data.length === 0) throw new Error(`${currentYear} goal plan: not allowed or row not found.`);
    return data[0].id;
  };

  const persistPlan = async (opts: {
    monthlyPlan?: MonthlyGoal[];
    annualVolume?: number;
    assumptions?: Record<string, number>;
    rowId?: string | null;
    silent?: boolean;
  }): Promise<boolean> => {
    const payload: Record<string, unknown> = {};
    if (opts.annualVolume !== undefined) payload.annual_volume_goal = opts.annualVolume;
    if (opts.monthlyPlan) payload.monthly_plan = JSON.parse(JSON.stringify(opts.monthlyPlan));
    if (opts.assumptions) payload.plan_assumptions = JSON.parse(JSON.stringify(opts.assumptions));
    if (Object.keys(payload).length === 0) return true;

    try {
      const savedId = await writePlan(payload, opts.rowId !== undefined ? opts.rowId : planRowId);
      setPlanRowId(savedId);
    } catch (err) {
      console.error('Failed to save goal plan', err);
      if (!opts.silent) toast({ title: 'Could not save goals', description: errorText(err), variant: 'destructive' });
      return false;
    }

    if (editingOnBehalf && !opts.silent && user && targetUserId) {
      await logAgentGoalChanges({
        agentUserId: targetUserId,
        changedBy: user.id,
        year: currentYear,
        changes: [
          ...(opts.monthlyPlan ? [{ field: 'monthly_plan' as const, oldValue: 'previous', newValue: 'updated' }] : []),
          ...(opts.assumptions ? [{ field: 'plan_assumptions' as const, oldValue: 'previous', newValue: 'updated' }] : []),
        ],
      });
      loadAudit();
    }
    return true;
  };

  const loadAudit = async () => {
    if (!queryUserId) return;
    setAuditEntries(await fetchAgentGoalAudit(queryUserId, currentYear));
  };

  const fetchAnnualGoals = async () => {
    if (!queryUserId) return;
    
    const { data } = await supabase
      .from('agent_goals')
      .select('*')
      .eq('user_id', queryUserId)
      .eq('period', 'yearly')
      .eq('year', currentYear)
      .in('goal_type', ['deals_closed', 'revenue']);
    
    // Also fetch 411 monthly goals from production_goals
    const { data: productionData } = await supabase
      .from('production_goals')
      .select('id, annual_volume_goal, monthly_goals, monthly_plan, plan_assumptions')
      .eq('user_id', queryUserId)
      .eq('year', currentYear)
      .maybeSingle();
    
    setPlanRowId(productionData?.id || null);
    const fourOneOneGoals: FourOneOneMonthlyGoal[] = (productionData?.monthly_goals as unknown as FourOneOneMonthlyGoal[]) || [];
    const storedPlan = (productionData?.monthly_plan as unknown as MonthlyGoal[]) || null;
    const storedAssumptions = (productionData?.plan_assumptions as unknown as Record<string, number>) || null;

    // One-time migration: anything still sitting in this browser is written up to the database.
    const legacyCalcRaw = localStorage.getItem(`goalCalcValues_${queryUserId}_${currentYear}`);
    const legacyPlanRaw = localStorage.getItem(`monthlyGoals_${queryUserId}_${currentYear}`);
    const legacyCalc = legacyCalcRaw ? JSON.parse(legacyCalcRaw) : null;
    const legacyPlan = legacyPlanRaw ? (JSON.parse(legacyPlanRaw) as MonthlyGoal[]) : null;
    const needsMigration = (!storedPlan && !!legacyPlan) || (!storedAssumptions && !!legacyCalc);
    if (needsMigration && user && queryUserId === user.id) {
      await persistPlan({
        monthlyPlan: storedPlan || legacyPlan || undefined,
        assumptions: storedAssumptions || legacyCalc || undefined,
        rowId: productionData?.id || null,
        silent: true,
      });
    }

    const effectiveAssumptions = storedAssumptions || legacyCalc;
    const volumeValue = productionData?.annual_volume_goal || 0;
    const rawPlan = storedPlan || legacyPlan;
    const effectivePlan = rawPlan ? rawPlan.map((m, i) => ({ ...m, volume: m.volume ?? applyAnnualVolume(createDefaultMonthlyGoals(0, 0), volumeValue)[i].volume })) : null;
    
    const dealsGoal = data?.find(g => g.goal_type === 'deals_closed');
    const gciGoal = data?.find(g => g.goal_type === 'revenue');
    const dealsValue = Number(dealsGoal?.target_value) || 0;
    const gciValue = Number(gciGoal?.target_value) || 0;
    const mergeFocus = (goal: MonthlyGoal, idx: number): MonthlyGoal => {
      const fourOneOneGoal = fourOneOneGoals.find(g => g.month === idx);
      return { ...goal, focus: fourOneOneGoal?.focus || goal.focus || '', target: fourOneOneGoal?.target || goal.target || '' };
    };

    // Planning year: an agent with a Business Planning row always shows that plan's deals, volume and GCI.
    // Older rows in agent_goals / production_goals are ignored for display and are not rewritten.
    let fromPlanning: PlanningAgentGoal | null = null;
    try {
      fromPlanning = await loadAgentPlanningGoal(queryUserId, currentYear);
    } catch (err) {
      console.error('Could not read Business Planning goals', err);
      toast({ title: 'Could not read Business Planning', description: errorText(err), variant: 'destructive' });
    }
    if (fromPlanning && (fromPlanning.deals !== null || fromPlanning.volume !== null || fromPlanning.gci !== null)) {
      const pDeals = fromPlanning.deals ?? 0;
      const pVolume = Math.round(fromPlanning.volume ?? 0);
      const pGci = fromPlanning.gci ?? 0;
      const calc = effectiveAssumptions || { avg_sale_price: 350000, commission_rate: 3, split_percent: 70, fallout_rate: 50 };
      setAnnualGoals({
        volume_goal: pVolume, deals_goal: pDeals, gci_goal: pGci,
        avg_sale_price: calc.avg_sale_price, commission_rate: calc.commission_rate,
        split_percent: calc.split_percent, fallout_rate: calc.fallout_rate ?? 50,
      });
      setFormData({
        volume_goal: fromPlanning.volume === null ? '' : String(pVolume),
        deals_goal: fromPlanning.deals === null ? '' : String(pDeals),
        gci_goal: fromPlanning.gci === null ? '' : String(Math.round(pGci)),
        avg_sale_price: String(calc.avg_sale_price), commission_rate: String(calc.commission_rate),
        split_percent: String(calc.split_percent), fallout_rate: String(calc.fallout_rate ?? 50),
      });
      setMonthlyGoals(planBreakdown(fromPlanning).months.map((m) => ({ ...m, focus: '', target: '' })).map(mergeFocus));
      setPlanSource(fromPlanning);
      return;
    }
    setPlanSource(null);

    if ((data && data.length > 0) || volumeValue > 0 || effectivePlan) {
      
      // Planning assumptions now live in the database; browser values are only a fallback.
      const calcValues = effectiveAssumptions || {
        avg_sale_price: 350000,
        commission_rate: 3,
        split_percent: 70,
        fallout_rate: 50
      };
      
      setAnnualGoals({
        id: dealsGoal?.id || gciGoal?.id,
        volume_goal: volumeValue,
        deals_goal: dealsValue,
        gci_goal: gciValue,
        avg_sale_price: calcValues.avg_sale_price,
        commission_rate: calcValues.commission_rate,
        split_percent: calcValues.split_percent,
        fallout_rate: calcValues.fallout_rate ?? 50
      });
      
      setFormData({
        volume_goal: volumeValue.toString(),
        deals_goal: dealsValue?.toString() || '',
        gci_goal: gciValue?.toString() || '',
        avg_sale_price: calcValues.avg_sale_price.toString(),
        commission_rate: calcValues.commission_rate.toString(),
        split_percent: calcValues.split_percent.toString(),
        fallout_rate: (calcValues.fallout_rate ?? 50).toString()
      });
      
      // Initialize monthly goals from the stored plan
      if (effectivePlan) {
        const parsed = fillEmptyFromAnnual(effectivePlan, dealsValue, gciValue);
        // Merge with 411 goals
        const merged = parsed.map((goal: MonthlyGoal, idx: number) => {
          const fourOneOneGoal = fourOneOneGoals.find(g => g.month === idx);
          return {
            ...goal,
            focus: fourOneOneGoal?.focus || goal.focus || '',
            target: fourOneOneGoal?.target || goal.target || ''
          };
        });
        setMonthlyGoals(merged);
      } else {
        const defaultGoals = applyAnnualVolume(createDefaultMonthlyGoals(dealsValue, gciValue), volumeValue);
        // Merge with 411 goals
        const merged = defaultGoals.map((goal, idx) => {
          const fourOneOneGoal = fourOneOneGoals.find(g => g.month === idx);
          return {
            ...goal,
            focus: fourOneOneGoal?.focus || '',
            target: fourOneOneGoal?.target || ''
          };
        });
        setMonthlyGoals(merged);
      }
    } else {
      setAnnualGoals({ volume_goal: 0, deals_goal: 0, gci_goal: 0, avg_sale_price: 350000, commission_rate: 3, split_percent: 70, fallout_rate: 50 });
      setFormData({ volume_goal: '', deals_goal: '', gci_goal: '', avg_sale_price: '350000', commission_rate: '3', split_percent: '70', fallout_rate: '50' });
      // No annual goals set yet, but still load 411 monthly goals
      const defaultGoals = createDefaultMonthlyGoals(0, 0);
      const merged = defaultGoals.map((goal, idx) => {
        const fourOneOneGoal = fourOneOneGoals.find(g => g.month === idx);
        return {
          ...goal,
          focus: fourOneOneGoal?.focus || '',
          target: fourOneOneGoal?.target || ''
        };
      });
      setMonthlyGoals(merged);
    }
  };

  useEffect(() => {
    fetchAnnualGoals();
    loadAudit();
  }, [queryUserId, hasFUB, effectiveFubUserId, currentYear]);

  // Reset the page while the newly selected year's data loads.
  useEffect(() => {
    setLoading(true);
  }, [selectedYear]);

  // Loading is done when both goals + metrics are loaded
  useEffect(() => {
    if (!metricsLoading) setLoading(false);
  }, [metricsLoading]);

  const handleSaveGoals = async () => {
    if (saving) return;
    if (!user || !targetUserId) {
      toast({
        title: 'Could not save goals',
        description: !user ? 'You are signed out. Sign in again, then save.' : 'No agent is selected to save goals for.',
        variant: 'destructive',
      });
      return;
    }

    const volumeTarget = Math.max(0, Math.round(parseFloat(formData.volume_goal) || 0));
    const dealsTarget = parseFloat(formData.deals_goal) || 0;
    const gciTarget = parseFloat(formData.gci_goal) || 0;
    const avgPrice = parseFloat(formData.avg_sale_price) || 350000;
    const commRate = parseFloat(formData.commission_rate) || 3;
    const splitPct = parseFloat(formData.split_percent) || 70;
    const falloutRate = parseFloat(formData.fallout_rate) || 50;

    // Monthly breakdown: a changed (or never spread) annual figure is spread across the year;
    // figures that did not change keep whatever monthly shape is already there.
    let updatedMonths: MonthlyGoal[] = monthlyGoals.map((m) => ({ ...m }));
    if (volumeTarget !== annualGoals.volume_goal || (volumeTarget > 0 && sumOf(updatedMonths, 'volume') === 0)) {
      updatedMonths = applyAnnualVolume(updatedMonths, volumeTarget);
    }
    if (dealsTarget !== annualGoals.deals_goal || sumOf(updatedMonths, 'deals') === 0) {
      updatedMonths = updatedMonths.map((m) => ({ ...m, deals: dealsTarget / 12 }));
    }
    if (gciTarget !== annualGoals.gci_goal || sumOf(updatedMonths, 'gci') === 0) {
      updatedMonths = updatedMonths.map((m) => ({ ...m, gci: gciTarget / 12 }));
    }

    // Planning-year agents: deals, volume and GCI belong to Business Planning, so only the
    // planning assumptions are saved here. Nothing is written to the goal rows.
    if (planSource) {
      setSaving(true);
      try {
        const savedPlanId = await writePlan({
          plan_assumptions: { avg_sale_price: avgPrice, commission_rate: commRate, split_percent: splitPct, fallout_rate: falloutRate },
        }, planRowId);
        setPlanRowId(savedPlanId);
      } catch (err) {
        console.error('Failed to save planning assumptions', err);
        toast({ title: `Could not save ${currentYear} assumptions`, description: errorText(err), variant: 'destructive' });
        setSaving(false);
        return; // keep the dialog open with what was typed
      }
      if (editingOnBehalf) {
        await logAgentGoalChanges({
          agentUserId: targetUserId,
          changedBy: user.id,
          year: currentYear,
          changes: [{ field: 'plan_assumptions', oldValue: 'previous', newValue: 'updated' }],
        });
        loadAudit();
      }
      setAnnualGoals((prev) => ({ ...prev, avg_sale_price: avgPrice, commission_rate: commRate, split_percent: splitPct, fallout_rate: falloutRate }));
      setShowSetup(false);
      toast({ title: `${currentYear} assumptions saved` });
      setSaving(false);
      return;
    }

    /** Update the yearly goal row if one exists for this agent and year, otherwise create it. */
    const saveYearlyGoal = async (goalType: 'deals_closed' | 'revenue', target: number, current: number, existingId?: string) => {
      const label = goalType === 'deals_closed' ? 'Deals goal' : 'GCI goal';
      const { data, error } = existingId
        ? await supabase.from('agent_goals').update({ target_value: target }).eq('id', existingId).select('id')
        : await supabase.from('agent_goals').insert({
            user_id: targetUserId,
            goal_type: goalType,
            target_value: target,
            current_value: current || 0,
            period: 'yearly',
            year: currentYear,
            category: 'business',
          }).select('id');
      if (error) throw new Error(`${label}: ${errorText(error)}`);
      if (!data || data.length === 0) throw new Error(`${label}: not allowed or row not found.`);
    };

    setSaving(true);
    try {
      const { data: existingGoals, error: findError } = await supabase
        .from('agent_goals')
        .select('id, goal_type')
        .eq('user_id', targetUserId)
        .eq('period', 'yearly')
        .eq('year', currentYear)
        .in('goal_type', ['deals_closed', 'revenue']);
      if (findError) throw findError;

      await saveYearlyGoal('deals_closed', dealsTarget, actualMetrics.deals_closed, existingGoals?.find(g => g.goal_type === 'deals_closed')?.id);
      await saveYearlyGoal('revenue', gciTarget, actualMetrics.gci_earned, existingGoals?.find(g => g.goal_type === 'revenue')?.id);

      const savedPlanId = await writePlan({
        annual_volume_goal: volumeTarget,
        monthly_plan: JSON.parse(JSON.stringify(updatedMonths)),
        plan_assumptions: { avg_sale_price: avgPrice, commission_rate: commRate, split_percent: splitPct, fallout_rate: falloutRate },
      }, planRowId);
      setPlanRowId(savedPlanId);
    } catch (err) {
      console.error('Failed to save goals', err);
      toast({
        title: `Could not save ${currentYear} goals`,
        description: errorText(err) + (editingOnBehalf ? ` Deal and GCI goals can only be saved by ${viewingAgentName || 'the agent'} from their own login.` : ''),
        variant: 'destructive',
      });
      setSaving(false);
      return; // keep the dialog open with what was typed
    }

    if (editingOnBehalf) {
      await logAgentGoalChanges({
        agentUserId: targetUserId,
        changedBy: user.id,
        year: currentYear,
        changes: [
          { field: 'annual_deals_goal', oldValue: annualGoals.deals_goal, newValue: dealsTarget },
          { field: 'annual_gci_goal', oldValue: annualGoals.gci_goal, newValue: gciTarget },
          { field: 'monthly_plan', oldValue: 'previous', newValue: 'updated' },
          { field: 'plan_assumptions', oldValue: 'previous', newValue: 'updated' },
        ],
      });
      loadAudit();
    }

    // Every write succeeded: show the saved values and breakdown straight away, then confirm from the database.
    setPlanSource(null);
    setMonthlyGoals(updatedMonths);
    setAnnualGoals({
      volume_goal: volumeTarget,
      deals_goal: dealsTarget,
      gci_goal: gciTarget,
      avg_sale_price: avgPrice,
      commission_rate: commRate,
      split_percent: splitPct,
      fallout_rate: falloutRate
    });
    setShowSetup(false);
    toast({ title: `${currentYear} goals saved`, description: 'Your goal breakdown is updated below.' });
    try {
      await fetchAnnualGoals();
    } finally {
      setSaving(false);
    }
  };

  const hasGoalsSet = annualGoals.volume_goal > 0 || annualGoals.deals_goal > 0 || annualGoals.gci_goal > 0 || monthlyGoals.some(m => (m.volume || 0) > 0 || m.deals > 0 || m.gci > 0);
  
  // Calculate totals from monthly breakdown (these are the "real" goals after editing)
  const totalVolumeGoal = monthlyGoals.reduce((sum, m) => sum + (m.volume || 0), 0);
  const volumeProgress = totalVolumeGoal > 0 ? Math.min(100, Math.round(actualMetrics.sales_volume_closed / totalVolumeGoal * 100)) : 0;
  const totalDealsGoal = monthlyGoals.reduce((sum, m) => sum + (m.deals || 0), 0);
  // While showing Business Planning figures the annual plan GCI is the goal, even if the quarter plan adds up differently.
  const totalGciGoal = planSource && annualGoals.gci_goal > 0 ? annualGoals.gci_goal : monthlyGoals.reduce((sum, m) => sum + (m.gci || 0), 0);
  const planSplit = planSource ? planBreakdown(planSource) : null;
  const planQuarterDealsTotal = planSplit ? planSplit.quarterDealsTotal : null;
  const planQuarterGciTotal = planSplit ? planSplit.quarterGciTotal : null;
  const lockedToPlan = !!planSource;
  
  const dealsProgress = totalDealsGoal > 0 
    ? Math.min(100, Math.round((actualMetrics.deals_closed / totalDealsGoal) * 100))
    : 0;
  
  const gciProgress = totalGciGoal > 0 
    ? Math.min(100, Math.round((actualMetrics.gci_earned / totalGciGoal) * 100))
    : 0;

  const totalDeals = actualMetrics.deals_closed + actualMetrics.deals_pending;
  const totalGci = actualMetrics.gci_earned + actualMetrics.gci_pending;

  // Calculate quarterly breakdowns from monthly goals
  const getQuarterlyGoals = (quarterIndex: number) => {
    const startMonth = quarterIndex * 3;
    const quarterMonths = monthlyGoals.slice(startMonth, startMonth + 3);
    // Collect 411 goals for this quarter
    const quarterFocuses = quarterMonths
      .map((m, idx) => ({ month: monthNames[startMonth + idx], focus: m.focus, target: m.target }))
      .filter(m => m.focus || m.target);
    return {
      volume: quarterMonths.reduce((sum, m) => sum + (m.volume || 0), 0),
      deals: quarterMonths.reduce((sum, m) => sum + m.deals, 0),
      gci: quarterMonths.reduce((sum, m) => sum + m.gci, 0),
      fourOneOneGoals: quarterFocuses
    };
  };

  // Calculate GCI from deals using saved rates
  const calculateGciFromDeals = (deals: number) => {
    return deals * annualGoals.avg_sale_price * (annualGoals.commission_rate / 100) * (annualGoals.split_percent / 100);
  };

  const updateMonthlyGoal = (monthIndex: number, volume: number) => {
    const updated = [...monthlyGoals];
    updated[monthIndex] = { ...updated[monthIndex], volume: Math.max(0, Math.round(volume)) };
    setMonthlyGoals(updated);
    persistPlan({ monthlyPlan: updated });
    setPlanSource(null); // an edit here is the agent's own saved goal from now on
  };

  const resetToEvenDistribution = () => {
    const newGoals = applyAnnualVolume(createDefaultMonthlyGoals(annualGoals.deals_goal, annualGoals.gci_goal), annualGoals.volume_goal);
    setMonthlyGoals(newGoals);
    persistPlan({ monthlyPlan: newGoals });
    setPlanSource(null); // an edit here is the agent's own saved goal from now on
    toast({ title: 'Goals reset to even distribution' });
  };

  if (loading) {
    return <div className="flex items-center justify-center h-64 text-gold animate-pulse">Loading goals...</div>;
  }

  return (
    <div className="space-y-6">
      <DebugMetricsPanel debugInfo={debugInfo} isAdmin={isAdmin} />
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div>
          <h1 className="text-3xl font-display font-bold text-foreground">
            {isViewingAsAgent ? `${viewingAgentName}'s ${currentYear} Goals` : `${currentYear} Goals`}
          </h1>
          <p className="text-muted-foreground mt-1">
            {isReadOnly
              ? 'Viewing agent goals (read-only)'
              : editingOnBehalf
                ? `Editing ${viewingAgentName}'s goals — changes are recorded in their goal history`
                : 'Track your annual targets'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Select value={String(selectedYear)} onValueChange={(v) => setSelectedYear(parseInt(v, 10))}>
            <SelectTrigger className="w-[110px] border-gold/30 text-gold" aria-label="Goal year">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {availableYears.map((y) => (
                <SelectItem key={y} value={String(y)}>{y}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          {!isReadOnly && (
            <Button
              variant="outline"
              className="border-gold/30 text-gold hover:bg-gold/10"
              onClick={() => setShowSetup(true)}
            >
              <Edit2 className="h-4 w-4 mr-2" /> {lockedToPlan ? 'Planning Assumptions' : hasGoalsSet ? 'Edit Goals' : 'Set Goals'}
            </Button>
          )}
        </div>
      </div>

      {planSource && (
        <div className="rounded-lg border border-gold/30 bg-gold/5 p-3 text-sm" data-testid="planning-source-note">
          <p className="font-medium text-foreground">
            {editingOnBehalf ? `From ${viewingAgentName ? `${viewingAgentName}'s` : "this agent's"}` : 'From your'} {currentYear} Business Planning — edit it in{' '}
            <Link to="/dashboard/business-planning" className="text-gold underline underline-offset-2">Business Planning</Link>
          </p>
          <p className="text-xs text-muted-foreground mt-1">
            {planSource.deals === null ? '—' : formatNumber(planSource.deals)} deals · {planSource.volume === null ? '—' : formatCurrency(planSource.volume)} volume · {planSource.gci === null ? '—' : formatCurrency(planSource.gci)} GCI{planSource.status ? ` (plan status: ${planSource.status})` : ''}.
          </p>
          {planQuarterDealsTotal !== null && planSource.deals !== null && planQuarterDealsTotal !== planSource.deals && (
            <p className="text-sm font-medium text-amber-500 mt-1" data-testid="planning-quarter-note">Quarter plan totals {formatNumber(planQuarterDealsTotal)}, annual total {formatNumber(planSource.deals)}.</p>
          )}
          {planQuarterGciTotal !== null && planSource.gci !== null && Math.abs(planQuarterGciTotal - planSource.gci) > 5 && (
            <p className="text-sm font-medium text-amber-500 mt-1">Quarter plan GCI totals {formatCurrency(planQuarterGciTotal)}, annual GCI {formatCurrency(planSource.gci)}.</p>
          )}
          {planSplit && !planSplit.hasQuarterDeals && (
            <p className="text-xs text-muted-foreground mt-1">No quarter plan filled in yet, so the breakdown below is an even split of the annual plan.</p>
          )}
        </div>
      )}

      {/* Goal Setup Dialog */}
      {auditEntries.length > 0 && (
        <div className="rounded-lg border border-border bg-muted/20 p-3 text-sm">
          <p className="font-medium text-foreground mb-1">Goal change history</p>
          <ul className="space-y-1 text-muted-foreground text-xs">
            {auditEntries.slice(0, 5).map((entry) => (
              <li key={entry.id}>
                {(AGENT_GOAL_FIELD_LABELS as Record<string, string>)[entry.field] || entry.field} set by{' '}
                <span className="text-foreground">{entry.changed_by_name}</span> on{' '}
                {new Date(entry.created_at).toLocaleDateString()}
                {entry.new_value && entry.new_value !== 'updated' ? ` → ${entry.new_value}` : ''}
              </li>
            ))}
          </ul>
        </div>
      )}

      <Dialog open={!isReadOnly && (showSetup || (!hasGoalsSet && !isViewingAsAgent))} onOpenChange={setShowSetup}>
        <DialogContent className="border-gold/20 bg-card max-h-[85vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-gold font-display text-xl">
              {lockedToPlan
                ? `${currentYear} Planning Assumptions`
                : editingOnBehalf ? `Set ${viewingAgentName}'s ${currentYear} Goals` : `Set Your ${currentYear} Goals`}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-6 pt-4">
            {lockedToPlan && (
              <p className="text-xs text-muted-foreground rounded-md border border-gold/30 bg-gold/5 p-2">
                Volume, deals and GCI come from {currentYear} Business Planning and can only be changed there. You can still save the assumptions below.
              </p>
            )}
            <div className="space-y-2">
              <Label htmlFor="annual-volume">Annual Volume Goal</Label>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-gold shrink-0" />
                <Input id="annual-volume" type="number" min="0" step="1" placeholder="e.g., 5000000" value={formData.volume_goal} disabled={lockedToPlan} onChange={(e) => setFormData({ ...formData, volume_goal: e.target.value })} />
              </div>
            </div>
            {/* Calculation inputs section */}
            <div className="p-4 rounded-lg bg-background/50 border border-gold/20 space-y-4">
              <p className="text-sm font-medium text-gold">Calculate GCI from deals</p>
              
              <div className="grid grid-cols-3 gap-3">
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Avg Sale Price</Label>
                  <div className="flex items-center">
                    <span className="text-muted-foreground mr-1">$</span>
                    <Input
                      type="number"
                      placeholder="350000"
                      value={formData.avg_sale_price}
                      onChange={(e) => {
                        const newFormData = { ...formData, avg_sale_price: e.target.value };
                        // Auto-calculate GCI
                        const deals = parseFloat(newFormData.deals_goal) || 0;
                        const price = parseFloat(e.target.value) || 0;
                        const commission = parseFloat(newFormData.commission_rate) || 0;
                        const split = parseFloat(newFormData.split_percent) || 0;
                        const calculatedGci = deals * price * (commission / 100) * (split / 100);
                        newFormData.gci_goal = Math.round(calculatedGci).toString();
                        setFormData(lockedToPlan ? { ...newFormData, gci_goal: formData.gci_goal } : newFormData);
                      }}
                      className="text-sm"
                    />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Commission %</Label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      step="0.1"
                      placeholder="3"
                      value={formData.commission_rate}
                      onChange={(e) => {
                        const newFormData = { ...formData, commission_rate: e.target.value };
                        const deals = parseFloat(newFormData.deals_goal) || 0;
                        const price = parseFloat(newFormData.avg_sale_price) || 0;
                        const commission = parseFloat(e.target.value) || 0;
                        const split = parseFloat(newFormData.split_percent) || 0;
                        const calculatedGci = deals * price * (commission / 100) * (split / 100);
                        newFormData.gci_goal = Math.round(calculatedGci).toString();
                        setFormData(lockedToPlan ? { ...newFormData, gci_goal: formData.gci_goal } : newFormData);
                      }}
                      className="text-sm"
                    />
                    <span className="text-muted-foreground ml-1">%</span>
                  </div>
                </div>
                
                <div className="space-y-1">
                  <Label className="text-xs text-muted-foreground">Your Split %</Label>
                  <div className="flex items-center">
                    <Input
                      type="number"
                      step="1"
                      placeholder="70"
                      value={formData.split_percent}
                      onChange={(e) => {
                        const newFormData = { ...formData, split_percent: e.target.value };
                        const deals = parseFloat(newFormData.deals_goal) || 0;
                        const price = parseFloat(newFormData.avg_sale_price) || 0;
                        const commission = parseFloat(newFormData.commission_rate) || 0;
                        const split = parseFloat(e.target.value) || 0;
                        const calculatedGci = deals * price * (commission / 100) * (split / 100);
                        newFormData.gci_goal = Math.round(calculatedGci).toString();
                        setFormData(lockedToPlan ? { ...newFormData, gci_goal: formData.gci_goal } : newFormData);
                      }}
                      className="text-sm"
                    />
                    <span className="text-muted-foreground ml-1">%</span>
                  </div>
                </div>
              </div>
            </div>
            
            <div className="space-y-2">
              <Label className="text-foreground">Annual Deals Goal</Label>
              <div className="flex items-center gap-3">
                <Home className="h-5 w-5 text-gold" />
                <Input
                  type="number"
                  placeholder="e.g., 24"
                  disabled={lockedToPlan}
                  value={formData.deals_goal}
                  onChange={(e) => {
                    const newFormData = { ...formData, deals_goal: e.target.value };
                    // Auto-calculate GCI
                    const deals = parseFloat(e.target.value) || 0;
                    const price = parseFloat(newFormData.avg_sale_price) || 0;
                    const commission = parseFloat(newFormData.commission_rate) || 0;
                    const split = parseFloat(newFormData.split_percent) || 0;
                    const calculatedGci = deals * price * (commission / 100) * (split / 100);
                    newFormData.gci_goal = Math.round(calculatedGci).toString();
                    setFormData(newFormData);
                  }}
                  className="text-lg"
                />
                <span className="text-muted-foreground shrink-0">deals</span>
              </div>
              <p className="text-xs text-muted-foreground">How many deals do you want to close this year?</p>
            </div>
            
            <div className="space-y-2">
              <Label className="text-foreground">{lockedToPlan ? 'Annual GCI Goal' : 'Annual GCI Goal (auto-calculated)'}</Label>
              <div className="flex items-center gap-3">
                <DollarSign className="h-5 w-5 text-gold" />
                <Input
                  type="number"
                  placeholder="e.g., 150000"
                  value={formData.gci_goal}
                  disabled={lockedToPlan}
                  onChange={(e) => setFormData({ ...formData, gci_goal: e.target.value })}
                  className="text-lg"
                />
              </div>
              <p className="text-xs text-muted-foreground">
                {lockedToPlan ? `From ${currentYear} Business Planning. For reference: ` : 'Based on '}{formData.deals_goal || 0} deals × {formatCurrency(parseInt(formData.avg_sale_price || '0'))} × {formData.commission_rate || 0}% × {formData.split_percent || 0}% split
              </p>
            </div>

            {/* Pipeline Fallout Rate */}
            <div className="p-4 rounded-lg bg-background/50 border border-gold/20 space-y-3">
              <div className="space-y-2">
                <Label className="text-foreground">Pipeline Fallout Rate</Label>
                <div className="flex items-center gap-3">
                  <Target className="h-5 w-5 text-gold" />
                  <Input
                    type="number"
                    step="1"
                    placeholder="50"
                    value={formData.fallout_rate}
                    onChange={(e) => setFormData({ ...formData, fallout_rate: e.target.value })}
                    className="text-lg w-24"
                  />
                  <span className="text-muted-foreground">%</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  What percentage of your pipeline leads do NOT convert to closed deals?
                </p>
              </div>
              
              {/* Pipeline Requirements Preview */}
              {formData.deals_goal && (
                <div className="pt-3 border-t border-gold/20 space-y-2">
                  <p className="text-sm font-medium text-gold">Pipeline Names Required</p>
                  <div className="grid grid-cols-3 gap-2 text-center">
                    <div className="p-2 rounded bg-card">
                      <p className="text-xs text-muted-foreground">Annual</p>
                      <p className="text-lg font-bold text-foreground">
                        {Math.ceil((parseFloat(formData.deals_goal) || 0) / ((100 - (parseFloat(formData.fallout_rate) || 50)) / 100))}
                      </p>
                    </div>
                    <div className="p-2 rounded bg-card">
                      <p className="text-xs text-muted-foreground">Quarterly</p>
                      <p className="text-lg font-bold text-foreground">
                        {Math.ceil(((parseFloat(formData.deals_goal) || 0) / 4) / ((100 - (parseFloat(formData.fallout_rate) || 50)) / 100))}
                      </p>
                    </div>
                    <div className="p-2 rounded bg-card">
                      <p className="text-xs text-muted-foreground">Monthly</p>
                      <p className="text-lg font-bold text-foreground">
                        {Math.ceil(((parseFloat(formData.deals_goal) || 0) / 12) / ((100 - (parseFloat(formData.fallout_rate) || 50)) / 100))}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            <Button 
              onClick={handleSaveGoals} 
              className="w-full bg-gold text-gold-foreground hover:bg-gold/90"
              disabled={saving || (!formData.volume_goal && !formData.deals_goal && !formData.gci_goal)}
            >
              {saving ? 'Saving…' : lockedToPlan ? 'Save Assumptions' : 'Save Goals'}
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Progress Dashboard */}
      {hasGoalsSet && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="border-gold/20 bg-card">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-display flex items-center gap-2"><TrendingUp className="h-5 w-5 text-gold" />Volume Closed</CardTitle>
                  <span className="text-2xl font-bold text-gold">{volumeProgress}%</span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={volumeProgress} className="h-3" />
                <p className="text-2xl font-bold text-foreground break-words">{formatCurrency(actualMetrics.sales_volume_closed)}</p>
                <p className="text-sm text-muted-foreground">/ {formatCurrency(totalVolumeGoal)} volume goal</p>
                <p className="text-sm text-gold">+{formatCurrency(actualMetrics.sales_volume_pending)} pending volume</p>
              </CardContent>
            </Card>

            {/* GCI Progress */}
            <Card className="border-gold/20 bg-gradient-to-br from-card to-gold/5">
              <CardHeader className="pb-2">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-lg font-display text-foreground flex items-center gap-2">
                    <DollarSign className="h-5 w-5 text-gold" />
                    GCI (Commission)
                  </CardTitle>
                  <span className={`text-2xl font-bold ${gciProgress >= 100 ? 'text-green-400' : 'text-gold'}`}>
                    {gciProgress}%
                  </span>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <Progress value={gciProgress} className="h-3" />
                <div className="flex justify-between text-sm">
                  <div>
                    <span className="text-3xl font-bold text-foreground">${actualMetrics.gci_earned.toLocaleString()}</span>
                    <span className="text-muted-foreground ml-2">/ ${Math.round(totalGciGoal).toLocaleString()}</span>
                  </div>
                  <div className="text-right">
                    <p className="text-amber-400 font-medium">+${actualMetrics.gci_pending.toLocaleString()} pending</p>
                    <p className="text-xs text-muted-foreground">${totalGci.toLocaleString()} total</p>
                  </div>
                </div>
                <div className="text-xs text-muted-foreground">
                  {totalGciGoal - actualMetrics.gci_earned > 0 
                    ? `${formatCurrency(Math.round(totalGciGoal - actualMetrics.gci_earned))} more to reach your goal`
                    : '🎉 Goal achieved!'}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Goal Breakdown Section */}
          <Card className="border-gold/20 bg-card">
            <CardHeader>
              <div className="flex items-center justify-between flex-wrap gap-2">
                <CardTitle className="text-lg font-display text-foreground flex items-center gap-2">
                  <Calendar className="h-5 w-5 text-gold" />
                  Goal Breakdown
                </CardTitle>
                <div className="flex items-center gap-2">
                  {!lockedToPlan && (
                    <Button 
                      variant="outline" 
                      size="sm" 
                      onClick={resetToEvenDistribution}
                      className="text-xs"
                    >
                      Reset to Even
                    </Button>
                  )}
                  <Select value={breakdownView} onValueChange={(v: 'monthly' | 'quarterly') => setBreakdownView(v)}>
                    <SelectTrigger className="w-[140px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="monthly">Monthly</SelectItem>
                      <SelectItem value="quarterly">Quarterly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-2">{lockedToPlan ? `From the quarter plan in ${currentYear} Business Planning — each quarter is spread evenly over its three months.` : 'Click on any value to edit it'}</p>
            </CardHeader>
            <CardContent>
              {breakdownView === 'monthly' ? (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
                  {monthNames.map((month, index) => (
                    <div 
                      key={month} 
                      className="p-3 rounded-lg bg-background/50 border border-primary/10 hover:border-gold/30 transition-colors cursor-pointer"
                      onClick={() => { if (!lockedToPlan) setEditingMonth(editingMonth === index ? null : index); }}
                    >
                      <p className="text-sm font-medium text-foreground mb-2">{month}</p>
                      {editingMonth === index ? (
                        <div className="space-y-2" onClick={(e) => e.stopPropagation()}>
                          <div className="space-y-1">
                            <Label htmlFor={`volume-month-${index}`} className="text-xs text-muted-foreground">Volume ($)</Label>
                            <Input
                              type="number"
                              id={`volume-month-${index}`}
                              min="0" step="1"
                              value={monthlyGoals[index]?.volume || 0}
                              onChange={(e) => updateMonthlyGoal(index, parseFloat(e.target.value) || 0)}
                              className="h-7 text-xs"
                            />
                          </div>
                          <div className="p-2 rounded bg-green-500/10 border border-green-500/20">
                            <p className="text-xs text-muted-foreground">GCI Goal</p>
                            <p className="text-sm font-bold text-green-400">
                              {formatCurrency(Math.round(monthlyGoals[index]?.gci || 0))}
                            </p>
                          </div>
                          <Button 
                            size="sm" 
                            className="w-full h-6 text-xs mt-1"
                            onClick={() => setEditingMonth(null)}
                          >
                            Done
                          </Button>
                        </div>
                      ) : (
                        <div className="space-y-1">
                          <div className="flex items-center gap-1 flex-wrap">
                            <Home className="h-3 w-3 text-gold" />
                            <span className="text-xs text-muted-foreground">Volume:</span>
                            <span className="text-xs font-medium text-gold">{formatCurrency(monthlyGoals[index]?.volume || 0)}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <DollarSign className="h-3 w-3 text-green-400" />
                            <span className="text-xs text-muted-foreground">GCI:</span>
                            <span className="text-xs font-medium text-green-400">{formatCurrency(Math.round(monthlyGoals[index]?.gci || 0))}</span>
                          </div>
                          {totalDealsGoal > 0 && (
                            <div className="flex items-center gap-1">
                              <Target className="h-3 w-3 text-muted-foreground" />
                              <span className="text-xs text-muted-foreground">Deals:</span>
                              <span className="text-xs font-medium text-foreground">{formatDeals(monthlyGoals[index]?.deals || 0)}</span>
                            </div>
                          )}
                          {(monthlyGoals[index]?.focus || monthlyGoals[index]?.target) && (
                            <div className="mt-2 pt-2 border-t border-primary/10">
                              {monthlyGoals[index]?.focus && (
                                <p className="text-xs text-primary truncate" title={monthlyGoals[index].focus}>
                                  📌 {monthlyGoals[index].focus}
                                </p>
                              )}
                              {monthlyGoals[index]?.target && (
                                <p className="text-xs text-muted-foreground truncate" title={monthlyGoals[index].target}>
                                  🎯 {monthlyGoals[index].target}
                                </p>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {quarterNames.map((quarter, index) => {
                    const quarterGoals = getQuarterlyGoals(index);
                    return (
                      <div 
                        key={quarter} 
                        className="p-4 rounded-lg bg-background/50 border border-primary/10 hover:border-gold/30 transition-colors cursor-pointer"
                        onClick={() => { if (!lockedToPlan) setEditingQuarter(editingQuarter === index ? null : index); }}
                      >
                        <p className="text-sm font-medium text-foreground mb-3">{quarter}</p>
                        {editingQuarter === index ? (
                          <div className="space-y-3" onClick={(e) => e.stopPropagation()}>
                            <p className="text-xs text-muted-foreground">Monthly volume goals ($)</p>
                            <div className="space-y-2">
                              {[0, 1, 2].map((monthOffset) => {
                                const monthIndex = index * 3 + monthOffset;
                                const monthVolume = monthlyGoals[monthIndex]?.volume || 0;
                                return (
                                  <div key={monthIndex} className="flex items-center gap-2">
                                    <span className="text-xs w-8">{monthNames[monthIndex]}</span>
                                    <Input
                                      type="number"
                                      aria-label={`${monthNames[monthIndex]} volume`}
                                      min="0" step="1"
                                      placeholder="Volume"
                                      value={monthVolume}
                                      onChange={(e) => updateMonthlyGoal(monthIndex, parseFloat(e.target.value) || 0)}
                                      className="h-6 text-xs flex-1"
                                    />
                                    <span className="text-xs text-green-400 w-20 text-right">
                                      {formatCurrency(Math.round(monthlyGoals[monthIndex]?.gci || 0))}
                                    </span>
                                  </div>
                                );
                              })}
                            </div>
                            <Button 
                              size="sm" 
                              className="w-full h-6 text-xs"
                              onClick={() => setEditingQuarter(null)}
                            >
                              Done
                            </Button>
                          </div>
                        ) : (
                          <div className="space-y-2">
                            <div className="flex items-center justify-between flex-wrap gap-1">
                              <div className="flex items-center gap-1">
                                <Home className="h-4 w-4 text-gold" />
                                <span className="text-sm text-muted-foreground">Volume</span>
                              </div>
                              <span className="text-lg font-bold text-gold">{formatCurrency(quarterGoals.volume)}</span>
                            </div>
                            <div className="flex items-center justify-between flex-wrap gap-1">
                              <div className="flex items-center gap-1">
                                <DollarSign className="h-4 w-4 text-green-400" />
                                <span className="text-sm text-muted-foreground">GCI</span>
                              </div>
                              <span className="text-lg font-bold text-green-400">{formatCurrency(Math.round(quarterGoals.gci))}</span>
                            </div>
                            {totalDealsGoal > 0 && (
                              <div className="flex items-center justify-between flex-wrap gap-1">
                                <div className="flex items-center gap-1">
                                  <Target className="h-4 w-4 text-muted-foreground" />
                                  <span className="text-sm text-muted-foreground">Deals</span>
                                </div>
                                <span className="text-lg font-bold text-foreground">{formatDeals(quarterGoals.deals)}</span>
                              </div>
                            )}
                            {quarterGoals.fourOneOneGoals.length > 0 && (
                              <div className="mt-3 pt-2 border-t border-primary/10 space-y-1">
                                <p className="text-xs font-medium text-muted-foreground mb-1">411 Goals</p>
                                {quarterGoals.fourOneOneGoals.map((goal, idx) => (
                                  <div key={idx} className="text-xs">
                                    <span className="text-muted-foreground">{goal.month}:</span>
                                    {goal.focus && (
                                      <p className="text-primary truncate pl-2" title={goal.focus}>📌 {goal.focus}</p>
                                    )}
                                    {goal.target && (
                                      <p className="text-muted-foreground truncate pl-2" title={goal.target}>🎯 {goal.target}</p>
                                    )}
                                  </div>
                                ))}
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
              <p className="text-xs text-muted-foreground mt-4 text-center">
                Total: {formatCurrency(totalVolumeGoal)} volume / {formatCurrency(Math.round(monthlyGoals.reduce((sum, m) => sum + m.gci, 0)))} GCI{totalDealsGoal > 0 ? ` / ${formatDeals(totalDealsGoal)} deals` : ''}
              </p>
            </CardContent>
          </Card>

          {/* Summary Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="border-gold/10 bg-card/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <Target className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Closed</p>
                    <p className="text-xl font-bold text-green-400">{formatCurrency(actualMetrics.deals_closed)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gold/10 bg-card/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10">
                    <TrendingUp className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Pending</p>
                    <p className="text-xl font-bold text-amber-400">{formatCurrency(actualMetrics.deals_pending)}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gold/10 bg-card/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-green-500/10">
                    <DollarSign className="h-5 w-5 text-green-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Earned</p>
                    <p className="text-xl font-bold text-green-400">${actualMetrics.gci_earned.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-gold/10 bg-card/50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-amber-500/10">
                    <DollarSign className="h-5 w-5 text-amber-400" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Pending GCI</p>
                    <p className="text-xl font-bold text-amber-400">${actualMetrics.gci_pending.toLocaleString()}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </>
      )}
    </div>
  );
};

export default Goals;
