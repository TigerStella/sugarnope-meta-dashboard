/**
 * 실제 게재 광고 크리에이티브 — Meta Ads MCP 실측
 * ------------------------------------------------------------------
 * 출처: `ads_get_creatives` (creative_ids 상세) + `ads_get_ad_preview`
 *   계정 1790532071911611 / 캠페인 "SugarNope_Meta_전환_패키지_2606"
 *
 * - title  = Ads Manager의 "제목(헤드라인)"
 * - body   = Ads Manager의 "기본 텍스트(primary text)"
 * - cta    = 행동 유도 버튼 (전부 SHOP_NOW)
 * - imageUrl / thumbnailUrl = fbcdn 서명 URL
 *
 * ⚠️ fbcdn 이미지 URL은 서명(만료 oe=...)이 있어 시간이 지나면 만료됩니다.
 *    화면에서는 <img onError> 로 만료 시 브랜드 카드(카피)로 폴백합니다.
 *    토큰(META_ACCESS_TOKEN)을 넣으면 /api 에서 최신 URL로 갱신 가능.
 *
 * "{{product.name}}" 는 카탈로그(다이내믹) 크리에이티브의 상품명 플레이스홀더.
 */

export interface Creative {
  id: string;
  title: string;
  body: string;
  cta: string;
  status: string;
  imageUrl: string | null;
  thumbnailUrl: string | null;
  dynamic?: boolean;
}

/** 인스타그램 피드 실제 미리보기 (Meta 제공 렌더링, 메인 광고 기준) */
export const AD_PREVIEW = {
  format: "Instagram Feed",
  url: "https://business.facebook.com/ads/api/preview_iframe.php?d=AQIHkPm2JkiS1obWmh7Vz17JUOxmuGTnziR803DoZLFf5m1DSjuHU96t92PAPAqn03ugyNgQzMcPzF2IJdp7s27xRFTLoe9M9VDKXWS7zGVu18gTaWQIEVRXKQ3XPy5j7kHSZX5XRukgi2AyXwAHdg-sepqCj8P55yUZol6OQrP_ldWipoIGFwANIDnWhM5splXaHIn3qWZ-spvsHqg0m5kPsdbMjdwhPhcYsWxEB2X9Eg&t=AQJBZ9XoUPUsA5z-KDk",
};

export const CREATIVES: Creative[] = [
  {
    id: "1390999692814187",
    title: "오피스·야식, 죄책감 제로",
    body: "오후 3시 탕비실 간식 고민 끝. 야식도 참지 않아도 되는 이유가 있어요. 고민은 슈가놉이, 당신은 맛만 보세요. 직접 먹어보고 고른 오피스 저당 간식.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl:
      "https://scontent-sea5-1.xx.fbcdn.net/v/t45.1600-4/726294710_10163341290666033_9174344522113704842_n.png?stp=dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=d5bd00&_nc_ohc=9fgBnn8Kt84Q7kNvwFy-7e8&_nc_oc=Adq8jc9Rk--35H7orxE_uwsAlfEO48vXR0Md-8yoRtmntDoeVJoVyiPSUwme0K2k4Ws&_nc_zt=1&_nc_ht=scontent-sea5-1.xx&edm=AEZPnVgEAAAA&_nc_gid=a64mMgsSgAZSqpYj_yzVvQ&_nc_tpa=Q5bMBQFc9Oxget_zQDTmfxLy-LAf0qAurBDc9A_-jO-yCfQJsqFW5NdsCZiiz2R79qIDJy8oPRTqb5qoPg&oh=00_Af-nH_WM0zlAIW_n9jQoJWCq5hgu0qBPhJ5b0ZsUnOh82A&oe=6A415125",
    thumbnailUrl: null,
  },
  {
    id: "977585761748667",
    title: "맛·성분 검증 저당 간식 세트",
    body: "아직 고민 중이세요? 직접 먹어보고 기준 통과한 저당 간식만 큐레이션합니다. 재구매율 80%의 이유, 첫 구매 30% 할인으로 확인해보세요.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl:
      "https://scontent-sea5-1.xx.fbcdn.net/v/t45.1600-4/722703135_10163341287491033_2718552837032890557_n.png?stp=dst-jpg_tt6&_nc_cat=109&ccb=1-7&_nc_sid=d5bd00&_nc_ohc=NJnWwTD3tmgQ7kNvwEdgbIf&_nc_oc=AdpaJHismPZQk501yPe_NTnnuT9ul3bVJ4g4INf4zJn2iwYiui6DwCbBSTRHoc8Jd58&_nc_zt=1&_nc_ht=scontent-sea5-1.xx&edm=AEZPnVgEAAAA&_nc_gid=a64mMgsSgAZSqpYj_yzVvQ&_nc_tpa=Q5bMBQGH5qTeRwtSYEUhuPyTcfVo9SvcKaj483HZqUw531m4_ZYJaNWLW4VmFfGRYc39PeZbPZgZdA7ECw&oh=00_Af-z8efXnMar3Dnf4wo5LtRziISyAKcpvEoJrUceaDtYSw&oe=6A414C7E",
    thumbnailUrl: null,
  },
  {
    id: "982351084435898",
    title: "프로틴은 챙기고, 당은 뺐다 💪",
    body: "오후 3시 탕비실 간식 고민 끝. 야식도 참지 않아도 되는 이유가 있어요. 고민은 슈가놉이, 당신은 맛만 보세요. 직접 먹어보고 고른 오피스 저당 간식.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl: null,
    thumbnailUrl: null,
  },
  {
    id: "2449251788911487",
    title: "프로틴은 챙기고, 당은 뺐다 💪",
    body: "아직 고민 중이세요? 직접 먹어보고 기준 통과한 저당 간식만 큐레이션합니다. 재구매율 80%의 이유, 첫 구매 30% 할인으로 확인해보세요.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl: null,
    thumbnailUrl: null,
  },
  {
    id: "2468121776946475",
    title: "SugarNope",
    body: "오후 3시 탕비실 간식 고민 끝. 야식도 참지 않아도 되는 이유가 있어요. 고민은 슈가놉이, 당신은 맛만 보세요. 직접 먹어보고 고른 오피스 저당 간식.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl: null,
    thumbnailUrl: null,
  },
  {
    id: "883644224129555",
    title: "{{product.name}}",
    body: "아직 고민 중이세요? 직접 먹어보고 기준 통과한 저당 간식만 큐레이션합니다. 재구매율 80%의 이유, 첫 구매 30% 할인으로 확인해보세요.",
    cta: "SHOP_NOW",
    status: "ACTIVE",
    imageUrl: null,
    thumbnailUrl: null,
    dynamic: true,
  },
];
