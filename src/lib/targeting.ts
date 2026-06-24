/**
 * 타겟 & 노출 위치 — 실제 노출(delivery) 기준 데이터
 * ------------------------------------------------------------------
 * 출처: Meta Ads MCP `ads_get_ad_entities`
 *   level="account", fields=["spend","impressions","clicks"], date_preset="last_30d",
 *   breakdowns=["publisher_platform"] / ["age"] / ["gender"]
 *   계정 1790532071911611 (KRW)
 *
 * ※ adset의 "설정된 타겟(targeting spec)"은 이 MCP가 필드로 제공하지 않아,
 *    "실제로 어디·누구에게 노출됐는가"(delivery breakdown)로 구성했습니다.
 *    전부 Meta 실측값이며 추측은 없습니다.
 *
 * 검증: 노출위치 합계 = 지출 ₩361,413 / 노출 63,800 / 클릭 3,268 (KPI와 일치).
 */

export interface BreakdownRow {
  key: string;
  label: string;
  spend: number;
  impressions: number;
  clicks: number;
}

export const TARGETING_META = {
  datePreset: "last_30d",
  dateStart: "2026-05-25",
  dateStop: "2026-06-23",
  note: "실제 노출(delivery) 기준",
};

/** 노출 위치 (publisher_platform) — 지출 내림차순 */
export const PLACEMENTS: BreakdownRow[] = [
  { key: "instagram", label: "Instagram", spend: 361075, impressions: 63677, clicks: 3266 },
  { key: "facebook", label: "Facebook", spend: 187, impressions: 66, clicks: 1 },
  { key: "threads", label: "Threads", spend: 151, impressions: 48, clicks: 1 },
  { key: "audience_network", label: "Audience Network", spend: 0, impressions: 9, clicks: 0 },
];

/** 연령 (age) */
export const AGES: BreakdownRow[] = [
  { key: "18-24", label: "18-24", spend: 2129, impressions: 501, clicks: 19 },
  { key: "25-34", label: "25-34", spend: 129205, impressions: 26759, clicks: 1147 },
  { key: "35-44", label: "35-44", spend: 185489, impressions: 30659, clicks: 1680 },
  { key: "45-54", label: "45-54", spend: 33635, impressions: 4621, clicks: 320 },
  { key: "55-64", label: "55-64", spend: 7835, impressions: 895, clicks: 75 },
  { key: "65+", label: "65+", spend: 2971, impressions: 363, clicks: 26 },
  { key: "unknown", label: "미상", spend: 149, impressions: 2, clicks: 1 },
];

/** 성별 (gender) */
export const GENDERS: BreakdownRow[] = [
  { key: "female", label: "여성", spend: 241962, impressions: 37950, clicks: 2193 },
  { key: "male", label: "남성", spend: 119358, impressions: 25771, clicks: 1074 },
  { key: "unknown", label: "미상", spend: 93, impressions: 79, clicks: 1 },
];
