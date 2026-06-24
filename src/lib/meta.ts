/**
 * Meta Graph API 연동 (서버 전용)
 * ------------------------------------------------------------------
 * 연결한 Meta MCP 는 Claude 세션 안에서만 동작하므로 Next.js 서버가
 * 직접 호출할 수 없습니다. 실시간 데이터를 보려면 Meta Graph API 를
 * 액세스 토큰으로 직접 호출해야 합니다.
 *
 * .env.local 설정:
 *   META_ACCESS_TOKEN=EAAB...        (필수: 시스템 사용자/장기 토큰)
 *   META_AD_ACCOUNT_IDS=1790532071911611,690251930764820  (선택, 기본=ACCOUNTS)
 *   META_DATE_PRESET=last_30d        (선택)
 *   META_GRAPH_VERSION=v21.0         (선택)
 *
 * 토큰이 없으면 라우트가 CAMPAIGN_SNAPSHOT(폴백)을 반환합니다.
 */

import {
  ACCOUNTS,
  CAMPAIGN_SNAPSHOT,
  type Campaign,
  type Snapshot,
} from "./data";

interface MetaAction {
  action_type: string;
  value: string;
}
interface MetaInsightRow {
  campaign_id?: string;
  campaign_name?: string;
  spend?: string;
  impressions?: string;
  actions?: MetaAction[];
  action_values?: MetaAction[];
  date_start?: string;
  date_stop?: string;
}

/** actions/action_values 배열에서 특정 action_type 의 수치를 뽑음 (없으면 null). */
function pick(rows: MetaAction[] | undefined, type: string): number | null {
  if (!rows) return null;
  const hit = rows.find((r) => r.action_type === type);
  if (!hit) return null;
  const n = Number(hit.value);
  return Number.isFinite(n) ? n : null;
}

export function hasLiveToken(): boolean {
  return Boolean(process.env.META_ACCESS_TOKEN);
}

function accountIds(): string[] {
  const env = process.env.META_AD_ACCOUNT_IDS;
  if (env) return env.split(",").map((s) => s.trim()).filter(Boolean);
  return ACCOUNTS.map((a) => a.id);
}

function accountName(id: string): string {
  return ACCOUNTS.find((a) => a.id === id)?.name ?? id;
}

/** 단일 광고계정의 캠페인 인사이트를 Graph API 로 조회. */
async function fetchAccountCampaigns(
  accountId: string,
  datePreset: string,
  version: string,
  token: string
): Promise<Campaign[]> {
  const fields = [
    "campaign_id",
    "campaign_name",
    "spend",
    "impressions",
    "actions",
    "action_values",
  ].join(",");

  const url =
    `https://graph.facebook.com/${version}/act_${accountId}/insights` +
    `?level=campaign&date_preset=${datePreset}` +
    `&fields=${encodeURIComponent(fields)}` +
    `&limit=500&access_token=${encodeURIComponent(token)}`;

  const res = await fetch(url, { cache: "no-store" });
  if (!res.ok) {
    const body = await res.text();
    throw new Error(`Graph API ${res.status} (act_${accountId}): ${body}`);
  }
  const json: { data?: MetaInsightRow[] } = await res.json();
  const rows = json.data ?? [];

  return rows.map((r) => ({
    id: r.campaign_id ?? "",
    name: r.campaign_name ?? "(이름없음)",
    accountId,
    accountName: accountName(accountId),
    status: "", // insights 응답엔 status 없음 — 필요 시 별도 조회
    spend: Math.round(Number(r.spend ?? 0)),
    impressions: Number(r.impressions ?? 0),
    linkClicks: pick(r.actions, "link_click") ?? 0,
    // 구매: 웹+오프라인 통합(omni_purchase) 우선, 없으면 픽셀 구매
    purchases:
      pick(r.actions, "omni_purchase") ??
      pick(r.actions, "purchase") ??
      pick(r.actions, "offsite_conversion.fb_pixel_purchase"),
    purchaseValue:
      pick(r.action_values, "omni_purchase") ??
      pick(r.action_values, "purchase") ??
      pick(r.action_values, "offsite_conversion.fb_pixel_purchase"),
  }));
}

/**
 * 실시간 인사이트 조회.
 * 토큰이 없으면 폴백 스냅샷을 그대로 반환.
 */
export async function getInsights(): Promise<Snapshot & { live: boolean }> {
  const token = process.env.META_ACCESS_TOKEN;
  const datePreset = process.env.META_DATE_PRESET ?? "last_30d";
  const version = process.env.META_GRAPH_VERSION ?? "v21.0";

  if (!token) {
    return { ...CAMPAIGN_SNAPSHOT, live: false };
  }

  const ids = accountIds();
  const settled = await Promise.allSettled(
    ids.map((id) => fetchAccountCampaigns(id, datePreset, version, token))
  );

  const campaigns: Campaign[] = [];
  for (const s of settled) {
    if (s.status === "fulfilled") campaigns.push(...s.value);
    else console.error("[meta] account fetch failed:", s.reason);
  }

  return {
    datePreset,
    dateStart: campaigns[0] ? "" : CAMPAIGN_SNAPSHOT.dateStart,
    dateStop: campaigns[0] ? "" : CAMPAIGN_SNAPSHOT.dateStop,
    campaigns,
    live: true,
  };
}
