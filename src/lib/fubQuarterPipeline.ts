import { SUPPORT_NAMES, dealDate, dealKind, productionKind } from '@/lib/firmDeals';
import { getDealWeight, inferDealCategory, type DealMetadataMap } from '@/lib/utils/dealWeight';

export type DealSide = 'buyer' | 'seller' | 'other';

export interface QuarterPipelineMetrics {
  units: number;
  volume: number;
  gci: number;
  pending: number;
  conditional: number;
  closed: number;
  /** Weighted units by side, from the Follow Up Boss pipeline the deal sits in. */
  buyers: number;
  sellers: number;
  /** Deals in a pipeline that is neither Buyers nor Sellers. */
  other: number;
}

/** One counted Follow Up Boss deal, as listed under its month. */
export interface PipelineDealRow {
  id: string;
  name: string;
  agents: string;
  kind: 'closed' | 'pending' | 'conditional';
  side: DealSide;
  lease: boolean;
  /** Closing date (sold date when closed, expected closing otherwise), yyyy-mm-dd; '' when missing. */
  date: string;
  volume: number;
  gci: number;
  weight: number;
}

export interface MonthPipelineBucket extends QuarterPipelineMetrics {
  /** 0 = January. */
  month: number;
  deals: PipelineDealRow[];
}

export interface MonthDealBuckets {
  /** January..December of the year, in order. */
  months: MonthPipelineBucket[];
  /** Pending or conditional deals with no closing date: in the year's headline, in no month. */
  undatedDeals: PipelineDealRow[];
  /** Deals at any other stage (not Closed, Pending or Offer) dated in the year: never counted. */
  otherStage: number;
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
  buyers: 0,
  sellers: 0,
  other: 0,
});

export const addQuarterMetrics = (a: QuarterPipelineMetrics, b: QuarterPipelineMetrics): QuarterPipelineMetrics => ({
  units: a.units + b.units,
  volume: a.volume + b.volume,
  gci: a.gci + b.gci,
  pending: a.pending + b.pending,
  conditional: a.conditional + b.conditional,
  closed: a.closed + b.closed,
  buyers: a.buyers + b.buyers,
  sellers: a.sellers + b.sellers,
  other: a.other + b.other,
});

const round2 = (n: number) => Math.round(n * 100) / 100;
export const roundQuarterMetrics = <T extends QuarterPipelineMetrics>(m: T): T => ({
  ...m,
  units: round2(m.units),
  pending: round2(m.pending),
  conditional: round2(m.conditional),
  closed: round2(m.closed),
  buyers: round2(m.buyers),
  sellers: round2(m.sellers),
  other: round2(m.other),
});

/**
 * Buyer or seller side of a Follow Up Boss deal, read from the pipeline it sits in
 * ("Buyers" / "Sellers"). Leases take the side of their pipeline too; a deal in any
 * other pipeline is 'other'.
 */
export function dealSide(deal: any): DealSide {
  const pipeline = String(deal?.pipelineName ?? '').toLowerCase();
  if (/buy|purchas|tenant/.test(pipeline)) return 'buyer';
  if (/sell|listing|landlord/.test(pipeline)) return 'seller';
  return 'other';
}

const sideField = { buyer: 'buyers', seller: 'sellers', other: 'other' } as const;

/**
 * Follow Up Boss deals of one year, bucketed by the month of their closing date.
 * Which deals count and in which state comes from the shared `productionKind` rule
 * (Closed by sold date, Pending and Offer/conditional by expected closing); units use the
 * shared lease weighting, GCI is commissionValue and volume is price, as on the Admin headline.
 */
export function bucketDealsByMonth(deals: any[], year: number, meta?: DealMetadataMap): MonthDealBuckets {
  const out: MonthDealBuckets = {
    months: Array.from({ length: 12 }, (_, month) => ({ ...emptyQuarterMetrics(), month, deals: [] })),
    undatedDeals: [],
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
    const weight = getDealWeight(deal, meta);
    const side = dealSide(deal);
    const month = Number(date.slice(5, 7));
    const dated = !!date && month >= 1 && month <= 12;
    const row: PipelineDealRow = {
      id: key ?? `${deal?.name ?? 'deal'}-${date}`,
      name: String(deal?.name ?? 'Unnamed deal'),
      agents: (deal?.users ?? [])
        .map((u: any) => String(u?.name ?? ''))
        .filter((n: string) => n && !SUPPORT_NAMES.test(n))
        .join(', '),
      kind,
      side,
      lease: inferDealCategory(deal, meta).category === 'lease',
      date: dated ? date : '',
      volume: Number(deal.price || 0),
      gci: Number(deal.commissionValue || 0),
      weight,
    };
    if (!dated) {
      out.undatedDeals.push(row);
      continue;
    }
    const bucket = out.months[month - 1];
    bucket.units += weight;
    bucket.volume += row.volume;
    bucket.gci += row.gci;
    bucket[kind] += weight;
    bucket[sideField[side]] += weight;
    bucket.deals.push(row);
  }
  for (const m of out.months) m.deals.sort((a, b) => a.date.localeCompare(b.date));
  return out;
}

/** The same deals as `bucketDealsByMonth`, summed into the year's four quarters. */
export function bucketDealsByQuarter(deals: any[], year: number, meta?: DealMetadataMap): QuarterDealBuckets {
  return quartersFromMonths(bucketDealsByMonth(deals, year, meta));
}

export function quartersFromMonths(byMonth: MonthDealBuckets): QuarterDealBuckets {
  const quarters = [emptyQuarterMetrics(), emptyQuarterMetrics(), emptyQuarterMetrics(), emptyQuarterMetrics()] as QuarterDealBuckets['quarters'];
  for (const m of byMonth.months) {
    const q = Math.floor(m.month / 3);
    quarters[q] = addQuarterMetrics(quarters[q], m);
  }
  return { quarters, undated: byMonth.undatedDeals.length, otherStage: byMonth.otherStage };
}
