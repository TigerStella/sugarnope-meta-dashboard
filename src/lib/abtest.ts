/**
 * A/B 테스트 — 소재(메시지) 변형 비교
 * ------------------------------------------------------------------
 * 두 캠페인("본" vs "테스트")으로 서로 다른 메시지 소재를 운영한 A/B.
 *  - A안: "오피스 간식 / 죄책감 제로" (인지·공감형)
 *  - B안: "재구매율 80% / 첫 구매 30% 할인" (혜택·전환형)
 *
 * 지표는 Meta 실측(spend/impressions/link click). CTR·CPC는 링크클릭 기준 계산.
 * ⚠️ 구매·구매전환값(=ROAS)은 미집계라 "전환 기준 승자"는 판별 불가.
 *    소재↔캠페인 매핑은 대표값 기준입니다.
 */

import { CREATIVES, type Creative } from "./creatives";

export interface Variant {
  key: "A" | "B";
  label: string;
  angle: string;
  campaignName: string;
  creativeId: string;
  spend: number;
  impressions: number;
  linkClicks: number;
}

export const AB_META = {
  dateStart: "2026-05-25",
  dateStop: "2026-06-23",
  note: "클릭 효율 기준 (구매·ROAS 미집계)",
};

export const AB_VARIANTS: Variant[] = [
  {
    key: "A",
    label: "A안 · 인지·공감형",
    angle: "오후 3시 오피스 간식 · 죄책감 제로",
    campaignName: "SugarNope_Meta_전환_패키지_2606",
    creativeId: "1390999692814187",
    spend: 181461,
    impressions: 31301,
    linkClicks: 1572,
  },
  {
    key: "B",
    label: "B안 · 혜택·할인형",
    angle: "재구매율 80% · 첫 구매 30% 할인",
    campaignName: "테스트 - SugarNope_Meta_전환_패키지_2606",
    creativeId: "977585761748667",
    spend: 179952,
    impressions: 32499,
    linkClicks: 1609,
  },
];

export function variantCreative(v: Variant): Creative | undefined {
  return CREATIVES.find((c) => c.id === v.creativeId);
}

export function ctrOf(v: Variant): number {
  return v.impressions > 0 ? (v.linkClicks / v.impressions) * 100 : 0;
}
export function cpcOf(v: Variant): number {
  return v.linkClicks > 0 ? v.spend / v.linkClicks : 0;
}

export const AB_VERDICT =
  "두 소재 성과 사실상 동률 — 통계적으로 유의미한 승자 없음";

export const AB_INSIGHTS: { title: string; detail: string }[] = [
  {
    title: "CTR 거의 동일 (A 5.02% · B 4.95%)",
    detail:
      "차이 0.07%p로 사실상 무의미. 두 메시지 모두 비슷한 클릭 유인력을 보였습니다.",
  },
  {
    title: "CPC는 B안이 소폭 우위 (₩112 vs ₩115)",
    detail:
      "약 2.6% 낮지만 효과 크기가 작아 단독 승자로 단정하기 어렵습니다.",
  },
  {
    title: "성과 동인은 메시지보다 '타겟·플랫폼'",
    detail:
      "두 소재 모두 CTR 5%대로 양호 — Instagram·여성·35-44세 집중 노출이 핵심 동력입니다.",
  },
  {
    title: "전환 기준 승자는 판별 불가",
    detail:
      "구매·구매전환값이 미집계라 ROAS 비교가 불가능. 전환 픽셀 연결 후 B안을 핵심 타겟에 집중해 재테스트를 권장합니다.",
  },
];
