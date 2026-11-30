import { dealDate, dealKind, productionKind } from '@/lib/firmDeals';
import { getDealWeight, type DealMetadataMap } from '@/lib/utils/dealWeight';

export interface QuarterPipelineMetrics {
  units: number;
  volume: number;
  gci: number;
  pending: number;
  conditional: number;
  closed: number;
}

export interface QuarterDealBuckets {
  /** Q1..Q4 of the year, in order. */
  quarters: [QuarterPipelineMetrics, QuarterPipelineMetrics, QuarterPipelineMetrics, QuarterPipelineMetrics];
  /** Pending or conditional deals with no closing date: in the year's headline, in no quarter. */
  undated: number;
  /** Deals at any other stage (not Closed, Pending or Offer) dated in the year: never counted. */
  otherStage: number;
}

export const emptyQuarterMetrics = (): QuarterPipelineMetrics => ({
  units: 0,
  volume: 0,
  gci: 0,
  pending: 0,
  conditional: 0,
  closed: 0,
});

export const addQuarterMetrics = (a: QuarterPipelineMetrics, b: QuarterPipelineMetrics): QuarterPipelineMetrics => ({
  units: a.units + b.units,
  volume: a.volume + b.volume,
  gci: a.gci + b.gci,
  pending: a.pending + b.pending,
  conditional: a.conditional + b.conditional,
  closed: a.closed + b.closed,
});

const round2 = (n: number) => Math.round(n * 100) / 100;
export const roundQuarterMetrics = (m: QuarterPipelineMetrics): QuarterPipelineMetrics => ({
  ...m,
  units: round2(m.units),
  pending: round2(m.pending),
  conditional: round2(m.conditional),
  closed: round2(m.closed),
});

/**
 * Follow Up Boss deals of one year, bucketed by the quarter of their closing date.
 * Which deals count and in which state comes from the shared `productionKind` rule
 * (Closed by sold date, Pending and Offer/conditional by expected closing); units use the
 * shared lease weighting, GCI is commissionValue and volume is price, as on the Admin headline.
 */
export function bucketDealsByQuarter(deals: any[], year: number, meta?: DealMetadataMap): QuarterDealBuckets {
  const out: QuarterDealBuckets = {
    quarters: [emptyQuarterMetrics(), emptyQuarterMetrics(), emptyQuarterMetrics(), emptyQuarterMetrics()],
    undated: 0,
    otherStage: 0,
  };
  const seen = new Set<string>();
  for (const deal of deals) {
    const key = deal?.id == null ? null : String(deal.id);
    if (key) {
      if (seen.has(key)) continue;
      seen.add(key);
    }
    const date = dealDate(deal);
    if (!dealKind(deal)) {
      if (date.startsWith(String(year))) out.otherStage += 1;
      continue;
    }
    const kind = productionKind(deal, year);
    if (!kind) continue;
    if (!date) {
      out.undated += 1;
      continue;
    }
    const month = Number(date.slice(5, 7));
    if (!(month >= 1 && month <= 12)) {
      out.undated += 1;
      continue;
    }
    const bucket = out.quarters[Math.floor((month - 1) / 3)];
    const weight = getDealWeight(deal, meta);
    bucket.units += weight;
    bucket.volume += Number(deal.price || 0);
    bucket.gci += Number(deal.commissionValue || 0);
    bucket[kind] += weight;
  }
  return out;
}
