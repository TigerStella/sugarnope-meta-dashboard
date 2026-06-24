"use client";

import { useState } from "react";
import {
  AB_VARIANTS,
  AB_INSIGHTS,
  AB_VERDICT,
  AB_META,
  variantCreative,
  ctrOf,
  cpcOf,
  type Variant,
} from "@/lib/abtest";
import { money, int, percent } from "@/lib/format";

function VariantImage({ v }: { v: Variant }) {
  const cr = variantCreative(v);
  const src = cr?.imageUrl ?? cr?.thumbnailUrl ?? null;
  const [failed, setFailed] = useState(!src);

  if (failed || !src) {
    return (
      <div
        className="flex aspect-video w-full items-center justify-center p-4 text-center"
        style={{
          background:
            "linear-gradient(135deg, var(--primary), var(--primary-strong))",
        }}
      >
        <span className="text-sm font-bold text-white">{cr?.title ?? v.angle}</span>
      </div>
    );
  }
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={cr?.title ?? v.label}
      className="aspect-video w-full object-cover"
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
    />
  );
}

export default function AbTestSection() {
  const [a, b] = AB_VARIANTS;
  const ctrWinner = ctrOf(a) >= ctrOf(b) ? "A" : "B";
  const cpcWinner = cpcOf(a) <= cpcOf(b) ? "A" : "B";

  function Card({ v }: { v: Variant }) {
    const cr = variantCreative(v);
    const ctr = ctrOf(v);
    const cpc = cpcOf(v);
    return (
      <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)]">
        <div className="flex items-center gap-2 px-4 pt-4">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand text-sm font-black text-white">
            {v.key}
          </span>
          <div>
            <div className="text-sm font-bold text-[var(--text)]">{v.label}</div>
            <div className="text-xs text-[var(--muted)]">{v.angle}</div>
          </div>
        </div>

        <div className="mt-3 overflow-hidden">
          <VariantImage v={v} />
        </div>

        <div className="p-4">
          <div className="line-clamp-1 text-sm font-bold text-[var(--text)]">
            {cr?.title}
          </div>
          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
            {cr?.body}
          </p>

          {/* 지표 */}
          <dl className="mt-3 grid grid-cols-3 gap-x-3 gap-y-2 text-xs">
            <div>
              <dt className="text-[var(--muted)]">지출</dt>
              <dd className="font-semibold tabular-nums text-[var(--text)]">
                {money(v.spend, "KRW")}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">노출</dt>
              <dd className="font-semibold tabular-nums text-[var(--text)]">
                {int(v.impressions)}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">링크 클릭</dt>
              <dd className="font-semibold tabular-nums text-[var(--text)]">
                {int(v.linkClicks)}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">CTR</dt>
              <dd className="font-semibold tabular-nums text-[var(--text)]">
                {percent(ctr)}
                {ctrWinner === v.key && (
                  <span className="ml-1 text-emerald-500">▲</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">CPC</dt>
              <dd className="font-semibold tabular-nums text-[var(--text)]">
                {money(Math.round(cpc), "KRW")}
                {cpcWinner === v.key && (
                  <span className="ml-1 text-emerald-500">▲</span>
                )}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">구매·ROAS</dt>
              <dd className="font-semibold text-[var(--muted)]">미집계</dd>
            </div>
          </dl>
        </div>
      </div>
    );
  }

  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[var(--text)]">
          A/B 테스트 — 소재 비교
        </h2>
        <span className="rounded-full border border-[var(--border)] px-2 py-0.5 text-xs text-[var(--muted)]">
          {AB_META.dateStart} ~ {AB_META.dateStop} · {AB_META.note}
        </span>
      </div>

      {/* 결론 배너 */}
      <div className="mb-4 flex items-center gap-2 rounded-lg border border-brand/30 bg-brand/10 px-3 py-2 text-sm font-semibold text-brand">
        <span>판정</span>
        <span className="font-bold">{AB_VERDICT}</span>
      </div>

      {/* 소재 2개 비교 */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Card v={a} />
        <Card v={b} />
      </div>

      {/* 인사이트 요약 */}
      <div className="mt-5">
        <div className="mb-2 text-xs font-medium text-[var(--muted)]">
          결과 인사이트
        </div>
        <ol className="space-y-2">
          {AB_INSIGHTS.map((ins, i) => (
            <li
              key={i}
              className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
            >
              <div className="flex items-start gap-2">
                <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-accent text-xs font-bold text-white">
                  {i + 1}
                </span>
                <div>
                  <div className="text-sm font-semibold text-[var(--text)]">
                    {ins.title}
                  </div>
                  <div className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                    {ins.detail}
                  </div>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
