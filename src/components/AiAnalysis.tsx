import type { Campaign, Currency } from "@/lib/data";
import type { Totals } from "@/lib/analysis";
import { money, percent, ratio } from "@/lib/format";

interface Props {
  campaigns: Campaign[];
  totals: Totals;
  currency: Currency;
}

/** 링크 클릭 단가 = 지출 / 링크클릭 (낮을수록 효율↑) */
function cplc(c: Campaign): number | null {
  return c.linkClicks > 0 ? c.spend / c.linkClicks : null;
}
/** 링크 CTR = 링크클릭 / 노출 × 100 */
function linkCtr(c: Campaign): number | null {
  return c.impressions > 0 ? (c.linkClicks / c.impressions) * 100 : null;
}

export default function AiAnalysis({ campaigns, totals, currency }: Props) {
  const roas =
    totals.purchaseValue !== null && totals.spend > 0
      ? totals.purchaseValue / totals.spend
      : null;
  const totalCtr =
    totals.impressions > 0
      ? (totals.linkClicks / totals.impressions) * 100
      : null;
  const totalCplc =
    totals.linkClicks > 0 ? totals.spend / totals.linkClicks : null;

  // 효율 랭킹: 링크 클릭 단가(낮은 순), 동률 시 CTR(높은 순)
  const ranked = [...campaigns]
    .filter((c) => c.linkClicks > 0)
    .sort((a, b) => {
      const ca = cplc(a) ?? Infinity;
      const cb = cplc(b) ?? Infinity;
      if (ca !== cb) return ca - cb;
      return (linkCtr(b) ?? 0) - (linkCtr(a) ?? 0);
    });
  const best = ranked[0] ?? null;
  const worst = ranked.length > 1 ? ranked[ranked.length - 1] : null;

  const purchasesTracked = totals.purchases !== null;

  // 핵심 진단
  const ctrTxt = totalCtr !== null ? `${totalCtr.toFixed(2)}%` : "미집계";
  const cplcTxt = totalCplc !== null ? money(Math.round(totalCplc), currency) : "미집계";
  const diagnosis = purchasesTracked
    ? `최근 기간 ${money(totals.spend, currency)} 집행 · 링크 CTR ${ctrTxt} · 링크 클릭당 ${cplcTxt} · 구매 ${totals.purchases?.toLocaleString("ko-KR")}건(ROAS ${
        roas !== null ? ratio(roas) : "미집계"
      }).`
    : `최근 기간 ${money(totals.spend, currency)} 집행 · 링크 CTR ${ctrTxt} · 링크 클릭당 ${cplcTxt}로 트래픽 효율은 확인되나, 구매가 미집계라 매출 기여는 알 수 없습니다.`;

  // 추천 액션
  const actions: { title: string; reason: string }[] = [];

  if (!purchasesTracked) {
    actions.push({
      title: "전환 추적(픽셀·전환 API) 연결로 구매·ROAS 집계 활성화",
      reason:
        "구매·구매 전환값이 'Not available'(미집계)로 반환됨. 전환 데이터가 없으면 좋은 클릭이 매출로 이어지는지 판단 불가.",
    });
  }

  // OFF 상태 캠페인 안내
  const offCount = campaigns.filter((c) => c.status === "off").length;
  if (offCount > 0 && offCount === campaigns.length) {
    actions.push({
      title: "모든 캠페인이 현재 OFF — 재개 또는 신규 집행 검토",
      reason: `${campaigns.length}개 캠페인이 모두 꺼져 있어 현재 신규 노출이 발생하지 않습니다. 지표는 과거 집행분 누적치입니다.`,
    });
  }

  // 본 캠페인 vs 테스트 캠페인 유사 규모 병행
  const testCamp = campaigns.find((c) => /테스트|test/i.test(c.name));
  const mainCamp = campaigns.find((c) => c !== testCamp);
  if (testCamp && mainCamp) {
    const diff =
      Math.abs(testCamp.spend - mainCamp.spend) /
      Math.max(testCamp.spend, mainCamp.spend, 1);
    if (diff < 0.15) {
      actions.push({
        title: "테스트·본 캠페인 거의 동일 예산 — 승자 통합 검토",
        reason: `'${testCamp.name}'(${money(testCamp.spend, currency)})가 본 캠페인(${money(
          mainCamp.spend,
          currency
        )})과 거의 같은 규모로 병행 중. 우위 캠페인에 예산을 몰면 학습 효율↑.`,
      });
    }
  }

  if (best) {
    actions.push({
      title: `효율 상위 '${best.name}'에 예산 비중 확대 검토`,
      reason: `링크 클릭당 ${money(Math.round(cplc(best) ?? 0), currency)} · CTR ${
        linkCtr(best)?.toFixed(2) ?? "-"
      }%로 계정 내 가장 효율적.`,
    });
  }

  const trimmed = actions.slice(0, 4);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-5">
      <div className="mb-4 flex items-center gap-2">
        <span className="rounded-md bg-brand/15 px-2 py-0.5 text-xs font-semibold text-brand">
          AI 분석
        </span>
        <span className="text-xs text-[var(--muted)]">
          데이터 자동 계산 (집계값 기반)
        </span>
      </div>

      <div className="mb-5">
        <div className="mb-1 text-xs font-medium text-[var(--muted)]">
          핵심 진단
        </div>
        <p className="text-base font-semibold leading-relaxed text-[var(--text)]">
          {diagnosis}
        </p>
      </div>

      <div className="mb-5">
        <div className="mb-2 text-xs font-medium text-[var(--muted)]">
          추천 액션
        </div>
        {trimmed.length === 0 ? (
          <p className="text-sm text-[var(--muted)]">
            특이 액션 없음 — 지표 양호.
          </p>
        ) : (
          <ol className="space-y-2">
            {trimmed.map((a, i) => (
              <li
                key={i}
                className="rounded-lg border border-[var(--border)] bg-[var(--bg)] p-3"
              >
                <div className="flex items-start gap-2">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-brand text-xs font-bold text-white">
                    {i + 1}
                  </span>
                  <div>
                    <div className="text-sm font-semibold text-[var(--text)]">
                      {a.title}
                    </div>
                    <div className="mt-0.5 text-xs leading-relaxed text-[var(--muted)]">
                      <span className="font-medium">근거 · </span>
                      {a.reason}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        <div className="rounded-lg border border-emerald-500/30 bg-emerald-500/5 p-3">
          <div className="text-xs font-medium text-emerald-500">
            ▲ 효율 상위 캠페인
          </div>
          {best ? (
            <>
              <div className="mt-1 truncate text-sm font-semibold text-[var(--text)]">
                {best.name}
              </div>
              <div className="mt-0.5 text-xs text-[var(--muted)]">
                링크 클릭당 {money(Math.round(cplc(best) ?? 0), currency)} · CTR{" "}
                {percent(linkCtr(best))}
              </div>
            </>
          ) : (
            <div className="mt-1 text-sm text-[var(--muted)]">미집계</div>
          )}
        </div>
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/5 p-3">
          <div className="text-xs font-medium text-rose-500">
            ▼ 효율 하위 캠페인
          </div>
          {worst ? (
            <>
              <div className="mt-1 truncate text-sm font-semibold text-[var(--text)]">
                {worst.name}
              </div>
              <div className="mt-0.5 text-xs text-[var(--muted)]">
                링크 클릭당 {money(Math.round(cplc(worst) ?? 0), currency)} · CTR{" "}
                {percent(linkCtr(worst))}
              </div>
            </>
          ) : (
            <div className="mt-1 text-sm text-[var(--muted)]">
              비교할 캠페인 부족
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
