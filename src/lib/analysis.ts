import type { Campaign } from "./data";

/** 계정/캠페인 합계 KPI — 캠페인 배열에서 직접 계산. */
export interface Totals {
  spend: number; // 지출 금액
  impressions: number; // 노출
  linkClicks: number; // 링크 클릭
  purchases: number | null; // 구매 (전부 미집계면 null)
  purchaseValue: number | null; // 구매 전환값 (전부 미집계면 null)
}

/** null(미집계)은 합산에서 제외하고, 하나라도 값이 있으면 합계 반환. */
function sumNullable(values: (number | null)[]): number | null {
  const real = values.filter((v): v is number => v !== null);
  if (real.length === 0) return null;
  return real.reduce((s, v) => s + v, 0);
}

export function getTotals(campaigns: Campaign[]): Totals {
  return {
    spend: campaigns.reduce((s, c) => s + c.spend, 0),
    impressions: campaigns.reduce((s, c) => s + c.impressions, 0),
    linkClicks: campaigns.reduce((s, c) => s + c.linkClicks, 0),
    purchases: sumNullable(campaigns.map((c) => c.purchases)),
    purchaseValue: sumNullable(campaigns.map((c) => c.purchaseValue)),
  };
}
