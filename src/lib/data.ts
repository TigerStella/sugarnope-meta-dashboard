/**
 * Meta Ads — 타입 정의 + 스냅샷(폴백) 데이터
 * ------------------------------------------------------------------
 * 출처: Meta Ads MCP `ads_get_ad_entities` (level=campaign, last_30d)
 *  - 계정: 1790532071911611 ("5_슈가놉_정세림", business: Artience)
 *  - 통화: KRW · 기간: 2026-05-25 ~ 2026-06-23
 *
 * 이 파일의 CAMPAIGN_SNAPSHOT 은 토큰(META_ACCESS_TOKEN)이 없을 때
 * /api/insights 가 돌려주는 "폴백" 값입니다. 토큰을 넣으면 라우트가
 * Meta Graph API 를 직접 호출해 실시간 값으로 대체합니다.
 *
 * ⚠️ 이 MCP/대시보드가 제공하는 KPI 는 5개뿐입니다:
 *    지출 / 노출 / 링크 클릭 / 구매 / 구매 전환값
 * 장바구니에 담기·결제 시작(및 각 전환값)은 이 MCP 가 필드 자체를
 * 노출하지 않아 포함하지 못합니다. (값 추측 금지 → 미포함)
 *
 * 구매·구매전환값은 Meta 가 "Not available" 로 반환하면 null(미집계).
 */

export type Currency = "KRW" | "USD";

export interface AccountMeta {
  id: string;
  name: string;
  currency: Currency;
}

export interface Campaign {
  id: string;
  name: string;
  accountId: string;
  accountName: string;
  status: string; // active | off | ...
  spend: number; // 지출 금액 (원)
  impressions: number; // 노출
  linkClicks: number; // 링크 클릭
  purchases: number | null; // 구매 (미집계 → null)
  purchaseValue: number | null; // 구매 전환값 (원, 미집계 → null)
}

/** 대시보드에서 사용하는 KPI 집합(요청 사양). */
export const KPI_KEYS = [
  "spend",
  "impressions",
  "linkClicks",
  "purchases",
  "purchaseValue",
] as const;

export const ACCOUNTS: AccountMeta[] = [
  { id: "1790532071911611", name: "5_슈가놉_정세림", currency: "KRW" },
  { id: "690251930764820", name: "(이름없음) 690251930764820", currency: "KRW" },
];

export interface Snapshot {
  datePreset: string;
  dateStart: string; // YYYY-MM-DD
  dateStop: string; // YYYY-MM-DD
  campaigns: Campaign[];
}

/**
 * 폴백 스냅샷 — Meta Ads MCP 로 직접 조회한 실측값.
 * 690251930764820 계정은 캠페인이 없어 비어 있음.
 */
export const CAMPAIGN_SNAPSHOT: Snapshot = {
  datePreset: "last_30d",
  dateStart: "2026-05-25",
  dateStop: "2026-06-23",
  campaigns: [
    {
      id: "120247639319500214",
      name: "SugarNope_Meta_전환_패키지_2606",
      accountId: "1790532071911611",
      accountName: "5_슈가놉_정세림",
      status: "off",
      spend: 181461,
      impressions: 31301,
      linkClicks: 1572,
      purchases: null,
      purchaseValue: null,
    },
    {
      id: "120247640897010214",
      name: "테스트 - SugarNope_Meta_전환_패키지_2606",
      accountId: "1790532071911611",
      accountName: "5_슈가놉_정세림",
      status: "off",
      spend: 179952,
      impressions: 32499,
      linkClicks: 1609,
      purchases: null,
      purchaseValue: null,
    },
  ],
};
