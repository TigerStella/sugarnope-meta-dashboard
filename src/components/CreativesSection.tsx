"use client";

import { useState } from "react";
import { CREATIVES, AD_PREVIEW, type Creative } from "@/lib/creatives";

const CTA_LABEL: Record<string, string> = {
  SHOP_NOW: "Shop Now",
  LEARN_MORE: "Learn More",
  SIGN_UP: "Sign Up",
};

function CreativeCard({ c }: { c: Creative }) {
  const src = c.imageUrl ?? c.thumbnailUrl;
  const [failed, setFailed] = useState(!src);

  return (
    <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--card)]">
      {/* 이미지 영역 (정사각 — 인스타 피드 기준) */}
      <div className="relative aspect-square w-full bg-[var(--light)]">
        {!failed && src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={src}
            alt={c.title}
            className="h-full w-full object-cover"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
          />
        ) : (
          // 만료/누락 시 브랜드 폴백 카드
          <div
            className="flex h-full w-full flex-col items-center justify-center p-5 text-center"
            style={{
              background:
                "linear-gradient(135deg, var(--primary), var(--primary-strong))",
            }}
          >
            <span className="text-lg font-bold leading-snug text-white">
              {c.title}
            </span>
            <span className="mt-2 text-[11px] text-white/70">
              {c.dynamic ? "다이내믹 카탈로그 광고" : "이미지 미리보기 만료"}
            </span>
          </div>
        )}
        <span className="absolute left-2 top-2 rounded-full bg-black/55 px-2 py-0.5 text-[10px] font-medium text-white backdrop-blur">
          {c.status === "ACTIVE" ? "● 게재중" : c.status}
        </span>
      </div>

      {/* 카피 */}
      <div className="p-3">
        <div className="line-clamp-1 text-sm font-bold text-[var(--text)]">
          {c.title}
        </div>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--muted)]">
          {c.body}
        </p>
        <div className="mt-3 inline-flex items-center rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-white">
          {CTA_LABEL[c.cta] ?? c.cta}
        </div>
      </div>
    </div>
  );
}

export default function CreativesSection() {
  return (
    <section className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="mb-1 flex flex-wrap items-center justify-between gap-2">
        <h2 className="text-base font-bold text-[var(--text)]">
          실제 게재 광고 크리에이티브
        </h2>
        <a
          href={AD_PREVIEW.url}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-md border border-brand px-2.5 py-1 text-xs font-semibold text-brand transition hover:bg-brand hover:text-white"
        >
          ↗ 인스타 실제 미리보기 ({AD_PREVIEW.format})
        </a>
      </div>
      <p className="mb-4 text-xs text-[var(--muted)]">
        페이스북·인스타그램에 실제 게재 중인 크리에이티브 {CREATIVES.length}종
        (헤드라인·본문·CTA·이미지 모두 Meta 실측). 이미지 URL은 서명 만료 시 카피
        카드로 자동 대체됩니다.
      </p>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-3">
        {CREATIVES.map((c) => (
          <CreativeCard key={c.id} c={c} />
        ))}
      </div>
    </section>
  );
}
