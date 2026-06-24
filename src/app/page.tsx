import Dashboard from "@/components/Dashboard";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      {/* 헤더 */}
      <header className="mb-6 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-md bg-brand text-sm font-black text-white">
              M
            </span>
            <h1 className="text-xl font-bold text-[var(--text)] sm:text-2xl">
              Meta Ads 대시보드
            </h1>
          </div>
          <p className="mt-1 text-sm text-[var(--muted)]">
            캠페인 · 광고 계정 · 핵심 KPI (지출 / 노출 / 링크 클릭 / 구매 / 구매
            전환값)
          </p>
        </div>
        <ThemeToggle />
      </header>

      <Dashboard />

      <footer className="mt-8 text-center text-xs text-[var(--muted)]">
        데이터 출처: Meta Graph API (토큰 설정 시 실시간) · 미설정 시 MCP 실측
        스냅샷.
      </footer>
    </main>
  );
}
