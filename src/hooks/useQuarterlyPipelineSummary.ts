import { useCallback, useEffect, useMemo, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useSelectedYear } from '@/hooks/useSelectedYear';
import { CalendarQuarter, calendarQuarter, rollingCalendarQuarters } from '@/lib/pipelineQuarters';
import { loadDeals } from '@/lib/firmDeals';
import { isDealCreditedTo } from '@/lib/dealAttribution';
import {
  addQuarterMetrics,
  bucketDealsByMonth,
  quartersFromMonths,
  roundQuarterMetrics,
  type MonthPipelineBucket,
  type PipelineDealRow,
  type QuarterPipelineMetrics,
} from '@/lib/fubQuarterPipeline';

export type { QuarterPipelineMetrics, MonthPipelineBucket, PipelineDealRow };

export interface QuarterPipelineSummary {
  current: CalendarQuarter & QuarterPipelineMetrics;
  next: CalendarQuarter & QuarterPipelineMetrics;
  combined: QuarterPipelineMetrics;
  combinedLabel: string;
  /** All four quarters of the selected year, Q1 first. */
  quarters: (CalendarQuarter & QuarterPipelineMetrics)[];
  /** January..December of the selected year, each with the deals counted in it. */
  months: MonthPipelineBucket[];
  /** Pending or conditional deals with no closing date — listed, counted in no month. */
  undatedDeals: PipelineDealRow[];
  /** Pending or conditional deals with no closing date — left out of every quarter. */
  undated: number;
  /** Deals at other Follow Up Boss stages dated in the year — never counted. */
  otherStage: number;
  /** The agent has no Follow Up Boss link, so there are no deals to count. */
  noFubLink: boolean;
  asOf: Date | null;
}

/**
 * Quarter cards count Follow Up Boss deals by closing date.
 * `agentUserId` null/undefined = the whole team; otherwise the deals credited to that agent,
 * with the same rule as the Dashboard's Follow Up Boss metrics.
 */
export function useQuarterlyPipelineSummary(agentUserId?: string | null, enabled = true) {
  // Both quarters follow the header's year and stay inside it.
  const { year } = useSelectedYear();
  const periods = useMemo(() => rollingCalendarQuarters(new Date(), year), [year]);
  const [summary, setSummary] = useState<QuarterPipelineSummary | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchSummary = useCallback(async () => {
    if (!enabled) {
      setSummary(null);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      let fubUserId: number | null = null;
      if (agentUserId) {
        const { data: profile } = await supabase
          .from('profiles')
          .select('fub_user_id')
          .eq('id', agentUserId)
          .maybeSingle();
        fubUserId = profile?.fub_user_id != null ? Number(profile.fub_user_id) : null;
      }
      const noFubLink = !!agentUserId && fubUserId == null;
      let asOf: Date | null = null;
      let deals: any[] = [];
      let meta;
      if (!noFubLink) {
        const loaded = await loadDeals();
        asOf = loaded.at;
        meta = loaded.meta;
        deals = fubUserId == null
          ? loaded.deals
          : loaded.deals.filter((d) => isDealCreditedTo(d, fubUserId as number, loaded.attribution));
      }
      const byMonth = bucketDealsByMonth(deals, year, meta);
      const buckets = quartersFromMonths(byMonth);
      const quarters = ([1, 2, 3, 4] as const).map((q) => ({
        ...calendarQuarter(year, q),
        ...roundQuarterMetrics(buckets.quarters[q - 1]),
      }));
      const current = quarters[periods.current.quarter - 1];
      const next = quarters[periods.next.quarter - 1];
      setSummary({
        current,
        next,
        combined: roundQuarterMetrics(addQuarterMetrics(current, next)),
        combinedLabel: periods.combinedLabel,
        quarters,
        months: byMonth.months.map(roundQuarterMetrics),
        undatedDeals: byMonth.undatedDeals,
        undated: buckets.undated,
        otherStage: buckets.otherStage,
        noFubLink,
        asOf,
      });
    } catch (error) {
      console.error('Quarterly pipeline summary failed to load:', error);
      setSummary(null);
    }
    setLoading(false);
  }, [agentUserId, enabled, periods, year]);

  useEffect(() => {
    void fetchSummary();
  }, [fetchSummary]);

  return { summary, loading, refetch: fetchSummary };
}
