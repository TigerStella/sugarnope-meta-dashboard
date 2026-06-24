/**
 * 추이 차트용 실측 데이터 (Meta Ads MCP, last_30d / 계정 1790532071911611, KRW)
 * ------------------------------------------------------------------
 * - DAILY_PLATFORM: 일별 × 노출위치(Instagram/Facebook) 지출·클릭
 *     (time_increment=1, breakdowns=["publisher_platform"])
 * - HOURLY: 시간대(0~23시) 합계 지출·클릭
 *     (breakdowns=["hourly_stats_aggregated_by_advertiser_time_zone"])
 * - DAILY_AGE: 일별 × 연령 클릭·지출
 *     (time_increment=1, breakdowns=["age"])
 *
 * ⚠️ Meta MCP는 호출당 breakdown 1개만 허용 → "일별 × 플랫폼 × 연령"처럼
 *    3중 교차는 불가. 그래서:
 *    · 연령=전체 → 플랫폼(IG/FB) 분리 표시
 *    · 특정 연령 선택 → 해당 연령 합계 표시(플랫폼 통합)
 *    · 시간대별 → 플랫폼/연령 분해는 MCP 미제공이라 합계만 표시
 *    전부 실측값이며 추측 없음.
 */

export const DATES = [
  "2026-06-19",
  "2026-06-20",
  "2026-06-21",
  "2026-06-22",
] as const;

export const AGE_KEYS = [
  "18-24",
  "25-34",
  "35-44",
  "45-54",
  "55-64",
  "65+",
] as const;
export type AgeKey = (typeof AGE_KEYS)[number];

export interface DailyPlatform {
  date: string;
  igSpend: number;
  fbSpend: number;
  igClicks: number;
  fbClicks: number;
}

/** 일별 × 플랫폼 (Instagram / Facebook). threads·audience_network는 노출 극소수라 제외. */
export const DAILY_PLATFORM: DailyPlatform[] = [
  { date: "2026-06-19", igSpend: 35296, fbSpend: 187, igClicks: 225, fbClicks: 1 },
  { date: "2026-06-20", igSpend: 149614, fbSpend: 0, igClicks: 1392, fbClicks: 0 },
  { date: "2026-06-21", igSpend: 134771, fbSpend: 0, igClicks: 1310, fbClicks: 0 },
  { date: "2026-06-22", igSpend: 41394, fbSpend: 0, igClicks: 339, fbClicks: 0 },
];

export interface HourPoint {
  hour: number;
  spend: number;
  clicks: number;
}

/** 시간대(광고주 시간대 기준) 합계 — last_30d 누적 */
export const HOURLY: HourPoint[] = [
  { hour: 0, spend: 13910, clicks: 136 },
  { hour: 1, spend: 10648, clicks: 108 },
  { hour: 2, spend: 7442, clicks: 81 },
  { hour: 3, spend: 4757, clicks: 47 },
  { hour: 4, spend: 2122, clicks: 20 },
  { hour: 5, spend: 6213, clicks: 59 },
  { hour: 6, spend: 9448, clicks: 85 },
  { hour: 7, spend: 12593, clicks: 113 },
  { hour: 8, spend: 17314, clicks: 147 },
  { hour: 9, spend: 19075, clicks: 168 },
  { hour: 10, spend: 17629, clicks: 143 },
  { hour: 11, spend: 16901, clicks: 143 },
  { hour: 12, spend: 21169, clicks: 178 },
  { hour: 13, spend: 14936, clicks: 133 },
  { hour: 14, spend: 13374, clicks: 122 },
  { hour: 15, spend: 15180, clicks: 144 },
  { hour: 16, spend: 14983, clicks: 141 },
  { hour: 17, spend: 33458, clicks: 238 },
  { hour: 18, spend: 16982, clicks: 160 },
  { hour: 19, spend: 14867, clicks: 131 },
  { hour: 20, spend: 18196, clicks: 179 },
  { hour: 21, spend: 21329, clicks: 198 },
  { hour: 22, spend: 25060, clicks: 251 },
  { hour: 23, spend: 13827, clicks: 143 },
];

export interface DailyAge {
  date: string;
  clicks: Record<AgeKey, number>;
  spend: Record<AgeKey, number>;
}

/** 일별 × 연령 (클릭·지출). 호버 시 "클릭한 타겟 연령대" 표시 + 연령 필터용. */
export const DAILY_AGE: DailyAge[] = [
  {
    date: "2026-06-19",
    clicks: { "18-24": 0, "25-34": 88, "35-44": 128, "45-54": 9, "55-64": 0, "65+": 1 },
    spend: { "18-24": 0, "25-34": 14077, "35-44": 19864, "45-54": 1428, "55-64": 0, "65+": 114 },
  },
  {
    date: "2026-06-20",
    clicks: { "18-24": 8, "25-34": 481, "35-44": 757, "45-54": 117, "55-64": 19, "65+": 10 },
    spend: { "18-24": 858, "25-34": 52391, "35-44": 80698, "45-54": 12666, "55-64": 1905, "65+": 1098 },
  },
  {
    date: "2026-06-21",
    clicks: { "18-24": 8, "25-34": 465, "35-44": 642, "45-54": 142, "55-64": 38, "65+": 15 },
    spend: { "18-24": 869, "25-34": 48478, "35-44": 65794, "45-54": 14035, "55-64": 3836, "65+": 1759 },
  },
  {
    date: "2026-06-22",
    clicks: { "18-24": 3, "25-34": 113, "35-44": 153, "45-54": 52, "55-64": 18, "65+": 0 },
    spend: { "18-24": 402, "25-34": 14259, "35-44": 19133, "45-54": 5506, "55-64": 2094, "65+": 0 },
  },
];

export interface AgeTotal {
  age: AgeKey;
  spend: number;
  clicks: number;
}

/** 연령대별 합계 (last_30d 누적) — '연령별' 차트 뷰용. (targeting AGES와 동일 실측, 미상 제외) */
export const AGE_TOTALS: AgeTotal[] = [
  { age: "18-24", spend: 2129, clicks: 19 },
  { age: "25-34", spend: 129205, clicks: 1147 },
  { age: "35-44", spend: 185489, clicks: 1680 },
  { age: "45-54", spend: 33635, clicks: 320 },
  { age: "55-64", spend: 7835, clicks: 75 },
  { age: "65+", spend: 2971, clicks: 26 },
];

export function mmdd(date: string): string {
  return date.slice(5);
}
