"use client";

import { useMemo, useState } from "react";
import {
  ComposedChart,
  Bar,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import {
  DAILY_PLATFORM,
  HOURLY,
  DAILY_AGE,
  AGE_TOTALS,
  AGE_KEYS,
  mmdd,
} from "@/lib/trends";

type Unit = "day" | "hour" | "age";

const C = {
  igSpend: "#B8483B", // 지출 IG (terracotta)
  fbSpend: "#C4943A", // 지출 FB (gold)
  igClicks: "#2D6A8E", // 클릭 IG (blue)
  fbClicks: "#8E5BA6", // 클릭 FB (purple)
  oneSpend: "#B8483B",
  oneClicks: "#2D6A8E",
};

const won = (v: number) => `₩${Number(v).toLocaleString("ko-KR")}`;
const num = (v: number) => Number(v).toLocaleString("ko-KR");

/** 커스텀 툴팁 — '일별'이면 그날 "클릭한 타겟 연령대" 분포를 함께 표시 */
function ChartTooltip({
  active,
  payload,
}: {
  active?: boolean;
  payload?: Array<{
    dataKey: string;
    name: string;
    value: number;
    color: string;
    payload: { date?: string; label: string };
  }>;
}) {
  if (!active || !payload || payload.length === 0) return null;
  const row = payload[0].payload;
  const dayData = row.date ? DAILY_AGE.find((d) => d.date === row.date) : null;
  const maxAge = dayData
    ? Math.max(...AGE_KEYS.map((k) => dayData.clicks[k]))
    : 0;

  return (
    <div
      style={{
        background: "var(--card)",
        border: "1px solid var(--border)",
        borderRadius: 10,
        padding: "10px 12px",
        fontSize: 12,
        color: "var(--text)",
        minWidth: 190,
        boxShadow: "0 6px 24px rgba(0,0,0,0.12)",
      }}
    >
      <div style={{ fontWeight: 700, marginBottom: 6 }}>{row.label}</div>
      {payload.map((p) => (
        <div
          key={p.dataKey}
          style={{ display: "flex", justifyContent: "space-between", gap: 14 }}
        >
          <span style={{ color: p.color }}>● {p.name}</span>
          <span style={{ fontVariantNumeric: "tabular-nums" }}>
            {p.dataKey.startsWith("지출") ? won(p.value) : num(p.value)}
          </span>
        </div>
      ))}

      {dayData && (
        <div
          style={{
            marginTop: 8,
            paddingTop: 8,
            borderTop: "1px solid var(--border)",
          }}
        >
          <div style={{ color: "var(--muted)", marginBottom: 5 }}>
            클릭한 타겟 연령대
          </div>
          {AGE_KEYS.map((k) => {
            const v = dayData.clicks[k];
            return (
              <div
                key={k}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 6,
                  margin: "3px 0",
                }}
              >
                <span style={{ width: 40, color: "var(--muted)" }}>{k}</span>
                <span
                  style={{
                    flex: 1,
                    height: 6,
                    background: "var(--light)",
                    borderRadius: 3,
                    overflow: "hidden",
                  }}
                >
                  <span
                    style={{
                      display: "block",
                      height: "100%",
                      width: `${maxAge > 0 ? (v / maxAge) * 100 : 0}%`,
                      background: "var(--accent)",
                    }}
                  />
                </span>
                <span
                  style={{
                    width: 30,
                    textAlign: "right",
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {v}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function TrendChart() {
  const [unit, setUnit] = useState<Unit>("day");

  const isDay = unit === "day";

  const data = useMemo(() => {
    if (unit === "day") {
      return DAILY_PLATFORM.map((d) => ({
        label: mmdd(d.date),
        date: d.date,
        "지출·IG": d.igSpend,
        "지출·FB": d.fbSpend,
        "클릭·IG": d.igClicks,
        "클릭·FB": d.fbClicks,
      }));
    }
    if (unit === "hour") {
      return HOURLY.map((h) => ({
        label: `${h.hour}시`,
        지출: h.spend,
        클릭: h.clicks,
      }));
    }
    // age
    return AGE_TOTALS.map((a) => ({
      label: `${a.age}세`,
      지출: a.spend,
      클릭: a.clicks,
    }));
  }, [unit]);

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      {/* 헤더 + 단위 드롭다운 (일별 / 시간대별 / 연령별) */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-sm font-semibold text-[var(--text)]">
          지출 · 클릭 추이
          <span className="ml-2 font-normal text-[var(--muted)]">
            (지출=막대 / 클릭=선)
          </span>
        </h2>
        <select
          value={unit}
          onChange={(e) => setUnit(e.target.value as Unit)}
          className="rounded-md border border-[var(--border)] bg-[var(--bg)] px-2.5 py-1.5 text-sm font-medium text-[var(--text)] outline-none focus:border-brand"
          aria-label="기간 단위"
        >
          <option value="day">일별</option>
          <option value="hour">시간대별</option>
          <option value="age">연령별</option>
        </select>
      </div>

      <div className="h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <ComposedChart
            data={data}
            margin={{ top: 12, right: 8, left: 8, bottom: 0 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="#9991" />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 12, fill: "#9a93a6" }}
              tickLine={false}
              axisLine={{ stroke: "#9993" }}
              interval={unit === "hour" ? 1 : 0}
            />
            <YAxis
              yAxisId="left"
              tick={{ fontSize: 11, fill: "#9a93a6" }}
              tickLine={false}
              axisLine={false}
              tickFormatter={(v) => `₩${(v / 1000).toLocaleString()}k`}
            />
            <YAxis
              yAxisId="right"
              orientation="right"
              tick={{ fontSize: 11, fill: "#9a93a6" }}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              cursor={{ fill: "rgba(184,72,59,0.06)" }}
              content={(props) => (
                <ChartTooltip
                  active={props.active}
                  payload={props.payload as never}
                />
              )}
            />
            <Legend wrapperStyle={{ fontSize: 12 }} />

            {/* 일별: 지출 막대(IG/FB) + 클릭 선(IG/FB) — Fragment로 감싸면 recharts가 인식 못 함 → 직접 자식 */}
            {isDay && (
              <Bar
                yAxisId="left"
                dataKey="지출·IG"
                fill={C.igSpend}
                radius={[3, 3, 0, 0]}
                barSize={18}
              />
            )}
            {isDay && (
              <Bar
                yAxisId="left"
                dataKey="지출·FB"
                fill={C.fbSpend}
                radius={[3, 3, 0, 0]}
                barSize={18}
              />
            )}
            {isDay && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="클릭·IG"
                stroke={C.igClicks}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            )}
            {isDay && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="클릭·FB"
                stroke={C.fbClicks}
                strokeWidth={2.5}
                dot={{ r: 3 }}
              />
            )}

            {/* 시간대별 / 연령별: 지출 막대 + 클릭 선 */}
            {!isDay && (
              <Bar
                yAxisId="left"
                dataKey="지출"
                fill={C.oneSpend}
                radius={[3, 3, 0, 0]}
                barSize={unit === "hour" ? 10 : 30}
              />
            )}
            {!isDay && (
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="클릭"
                stroke={C.oneClicks}
                strokeWidth={2.5}
                dot={unit === "hour" ? false : { r: 3 }}
              />
            )}
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* 안내 */}
      <p className="mt-2 text-[11px] leading-relaxed text-[var(--muted)]">
        {unit === "day"
          ? "지출 막대는 Instagram·Facebook 색으로 구분, 클릭은 플랫폼별 선. 선에 마우스를 올리면 그날 클릭한 타겟의 연령대 분포가 표시됩니다."
          : unit === "hour"
            ? "시간대(광고주 시간대)별 지출 막대 + 클릭 선. 17시·22시 전후가 가장 높습니다."
            : "연령대별 지출 막대 + 클릭 선. 35-44세가 지출·클릭 모두 최다입니다."}
      </p>
    </div>
  );
}
