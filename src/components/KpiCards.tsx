import type { Totals } from "@/lib/analysis";
import type { Currency } from "@/lib/data";
import { money, int, ratio } from "@/lib/format";

interface Props {
  totals: Totals;
  currency: Currency;
}

export default function KpiCards({ totals, currency }: Props) {
  // ROAS = 구매 전환값 / 지출 (구매전환값 미집계면 null → "미집계")
  const roas =
    totals.purchaseValue !== null && totals.spend > 0
      ? totals.purchaseValue / totals.spend
      : null;

  const kpis = [
    { label: "ROAS", value: roas === null ? "미집계" : ratio(roas), emphasis: true },
    { label: "지출 금액", value: money(totals.spend, currency) },
    { label: "노출", value: int(totals.impressions) },
    { label: "링크 클릭", value: int(totals.linkClicks) },
    // 전환 = 구매 전환(omni_purchase). Meta가 "Not available" 반환 시 미집계.
    { label: "전환", value: int(totals.purchases) },
    { label: "구매 전환값", value: money(totals.purchaseValue, currency) },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
      {kpis.map((k) => {
        const muted = k.value === "미집계";
        return (
          <div
            key={k.label}
            className={`rounded-xl border bg-[var(--card)] p-4 ${
              k.emphasis
                ? "border-brand ring-1 ring-brand/30"
                : "border-[var(--border)]"
            }`}
          >
            <div
              className={`text-xs font-medium ${
                k.emphasis ? "text-brand" : "text-[var(--muted)]"
              }`}
            >
              {k.label}
            </div>
            <div
              className={`mt-1 text-xl font-bold tabular-nums sm:text-2xl ${
                muted ? "text-[var(--muted)]" : "text-[var(--text)]"
              }`}
            >
              {k.value}
            </div>
          </div>
        );
      })}
    </div>
  );
}
