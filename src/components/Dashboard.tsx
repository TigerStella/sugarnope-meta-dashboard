"use client";

import { useCallback, useEffect, useState } from "react";
import type { Campaign, Currency } from "@/lib/data";
import { getTotals } from "@/lib/analysis";
import KpiCards from "./KpiCards";
import TrendChart from "./TrendChart";
import CampaignTable from "./CampaignTable";
import TargetingSection from "./TargetingSection";
import AbTestSection from "./AbTestSection";
import CreativesSection from "./CreativesSection";

interface InsightsResponse {
  datePreset?: string;
  dateStart?: string;
  dateStop?: string;
  campaigns: Campaign[];
  live?: boolean;
  error?: string;
}

const CURRENCY: Currency = "KRW";

export default function Dashboard() {
  const [data, setData] = useState<InsightsResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/insights", { cache: "no-store" });
      const json: InsightsResponse = await res.json();
      if (!res.ok || json.error) throw new Error(json.error ?? `HTTP ${res.status}`);
      setData(json);
    } catch (e) {
      setError(e instanceof Error ? e.message : "불러오기 실패");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const campaigns = data?.campaigns ?? [];
  const totals = getTotals(campaigns);

  return (
    <div className="space-y-5">
      {/* 상태 바 */}
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
        <div className="flex items-center gap-2">
          {data?.live ? (
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-medium text-emerald-500">
              ● 실시간 (Graph API)
            </span>
          ) : (
            <span className="rounded-full bg-amber-500/15 px-2 py-0.5 font-medium text-amber-500">
              ● 스냅샷 (토큰 미설정)
            </span>
          )}
          {data?.dateStart && data?.dateStop && (
            <span className="text-[var(--muted)]">
              {data.dateStart} ~ {data.dateStop} ({data.datePreset})
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={load}
          disabled={loading}
          className="rounded-md border border-[var(--border)] px-2.5 py-1 font-medium text-[var(--text)] transition hover:bg-[var(--card)] disabled:opacity-50"
        >
          {loading ? "불러오는 중…" : "새로고침"}
        </button>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3 text-sm text-rose-500">
          데이터 오류: {error}
        </div>
      )}

      <KpiCards totals={totals} currency={CURRENCY} />
      <TrendChart />
      <CampaignTable campaigns={campaigns} currency={CURRENCY} />
      <TargetingSection />
      <AbTestSection />

      <p className="text-xs leading-relaxed text-[var(--muted)]">
        KPI 5종(지출·노출·링크 클릭·구매·구매 전환값)만 표시합니다. 장바구니에
        담기·결제 시작 및 각 전환값은 연결된 Meta MCP/API 가 해당 필드를 제공하지
        않아 포함하지 않습니다. 구매·구매 전환값이 &quot;미집계&quot;면 Meta 가
        해당 기간에 값을 반환하지 않은 것입니다.
      </p>

      {/* 하단: 실제 게재 광고 이미지 */}
      <CreativesSection />
    </div>
  );
}
