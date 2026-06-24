import {
  PLACEMENTS,
  AGES,
  GENDERS,
  TARGETING_META,
  type BreakdownRow,
} from "@/lib/targeting";
import { int, percent } from "@/lib/format";

function pctOf(rows: BreakdownRow[], value: number) {
  const total = rows.reduce((s, r) => s + r.impressions, 0);
  return total > 0 ? (value / total) * 100 : 0;
}

/** 가로 막대 한 줄 */
function Bar({
  label,
  value,
  pct,
  color,
  sub,
}: {
  label: string;
  value: string;
  pct: number;
  color: string;
  sub?: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="w-28 shrink-0 text-sm font-medium text-[var(--text)]">
        {label}
      </div>
      <div className="relative h-7 flex-1 overflow-hidden rounded-md bg-[var(--light)] dark:bg-black/20">
        <div
          className="flex h-full items-center rounded-md px-2 text-xs font-semibold text-white transition-all"
          style={{ width: `${Math.max(pct, 2)}%`, background: color }}
        >
          {pct >= 12 ? `${pct.toFixed(1)}%` : ""}
        </div>
      </div>
      <div className="w-28 shrink-0 text-right text-xs tabular-nums text-[var(--muted)]">
        {value}
        {sub ? <span className="ml-1">· {sub}</span> : null}
      </div>
    </div>
  );
}

export default function TargetingSection() {
  const primary = "var(--primary)";
  const accent = "var(--accent)";

  // 성별 도넛 (지출 기준)
  const gSpendTotal = GENDERS.reduce((s, g) => s + g.spend, 0);
  const female = GENDERS.find((g) => g.key === "female")?.spend ?? 0;
  const male = GENDERS.find((g) => g.key === "male")?.spend ?? 0;
  const femalePct = gSpendTotal > 0 ? (female / gSpendTotal) * 100 : 0;
  const malePct = gSpendTotal > 0 ? (male / gSpendTotal) * 100 : 0;
  const donut = `conic-gradient(var(--primary) 0 ${femalePct}%, var(--accent) ${femalePct}% ${
    femalePct + malePct
  }%, var(--border) ${femalePct + malePct}% 100%)`;

  const topPlacement = PLACEMENTS[0];
  const topPlacementPct = pctOf(PLACEMENTS, topPlacement.impressions);
  const topAge = [...AGES].sort((a, b) => b.impressions - a.impressions)[0];

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[var(--text)]">
          타겟 &amp; 노출 위치
        </h2>
        <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]">
          {TARGETING_META.note} · {TARGETING_META.datePreset}
        </span>
      </div>

      {/* 요약 한 줄 */}
      <p className="mb-5 text-sm leading-relaxed text-[var(--muted)]">
        노출의{" "}
        <b className="text-brand">
          {topPlacementPct.toFixed(1)}%가 {topPlacement.label}
        </b>{" "}
        에서 발생했고, <b className="text-brand">여성 {femalePct.toFixed(0)}%</b>{" "}
        ·{" "}
        <b className="text-brand">{topAge.label}세</b> 비중이 가장 높습니다.
      </p>

      <div className="grid gap-4 lg:grid-cols-2">
        {/* 노출 위치 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            노출 위치 (Placement)
          </div>
          <div className="space-y-2.5">
            {PLACEMENTS.map((p, i) => (
              <Bar
                key={p.key}
                label={p.label}
                value={`${int(p.impressions)}회`}
                pct={pctOf(PLACEMENTS, p.impressions)}
                color={i === 0 ? primary : accent}
              />
            ))}
          </div>
        </div>

        {/* 성별 */}
        <div className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
          <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
            성별 (지출 기준)
          </div>
          <div className="flex items-center gap-5">
            <div
              className="relative h-28 w-28 shrink-0 rounded-full"
              style={{ background: donut }}
            >
              <div className="absolute inset-[18%] flex flex-col items-center justify-center rounded-full bg-[var(--card)]">
                <span className="text-lg font-bold text-[var(--text)]">
                  {femalePct.toFixed(0)}%
                </span>
                <span className="text-[10px] text-[var(--muted)]">여성</span>
              </div>
            </div>
            <ul className="space-y-2 text-sm">
              <li className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-brand" />
                <span className="text-[var(--text)]">여성</span>
                <span className="tabular-nums text-[var(--muted)]">
                  {percent(femalePct, 1)}
                </span>
              </li>
              <li className="flex items-center gap-2">
                <span className="inline-block h-3 w-3 rounded-sm bg-accent" />
                <span className="text-[var(--text)]">남성</span>
                <span className="tabular-nums text-[var(--muted)]">
                  {percent(malePct, 1)}
                </span>
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 연령대 (full width) */}
      <div className="mt-4 rounded-lg border border-[var(--border)] bg-[var(--bg)] p-4">
        <div className="mb-3 text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
          연령대 (노출 기준)
        </div>
        <div className="space-y-2.5">
          {AGES.filter((a) => a.key !== "unknown").map((a) => {
            const isTop = a.key === topAge.key;
            return (
              <Bar
                key={a.key}
                label={`${a.label}세`}
                value={`${int(a.impressions)}회`}
                pct={pctOf(AGES, a.impressions)}
                color={isTop ? "var(--primary)" : "var(--accent)"}
              />
            );
          })}
        </div>
      </div>
    </section>
  );
}
