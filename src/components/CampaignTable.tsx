"use client";

import { useState } from "react";
import type { Campaign, Currency } from "@/lib/data";
import { money, int } from "@/lib/format";

type SortKey =
  | "name"
  | "accountName"
  | "spend"
  | "impressions"
  | "linkClicks"
  | "purchases"
  | "purchaseValue";
type Dir = "asc" | "desc";

const COLUMNS: { key: SortKey; label: string; numeric: boolean }[] = [
  { key: "name", label: "캠페인", numeric: false },
  { key: "accountName", label: "광고 계정", numeric: false },
  { key: "spend", label: "지출 금액", numeric: true },
  { key: "impressions", label: "노출", numeric: true },
  { key: "linkClicks", label: "링크 클릭", numeric: true },
  { key: "purchases", label: "구매", numeric: true },
  { key: "purchaseValue", label: "구매 전환값", numeric: true },
];

interface Props {
  campaigns: Campaign[];
  currency: Currency;
}

export default function CampaignTable({ campaigns, currency }: Props) {
  const [sortKey, setSortKey] = useState<SortKey>("spend");
  const [dir, setDir] = useState<Dir>("desc");

  function onSort(key: SortKey) {
    if (key === sortKey) {
      setDir(dir === "asc" ? "desc" : "asc");
    } else {
      setSortKey(key);
      setDir(key === "name" || key === "accountName" ? "asc" : "desc");
    }
  }

  const rows = [...campaigns].sort((a, b) => {
    const av = a[sortKey];
    const bv = b[sortKey];
    if (av === null && bv === null) return 0; // 둘 다 미집계
    if (av === null) return 1; // 미집계는 항상 뒤로
    if (bv === null) return -1;
    if (typeof av === "string" && typeof bv === "string") {
      return dir === "asc" ? av.localeCompare(bv) : bv.localeCompare(av);
    }
    return dir === "asc"
      ? (av as number) - (bv as number)
      : (bv as number) - (av as number);
  });

  function cell(c: Campaign, key: SortKey) {
    switch (key) {
      case "spend":
        return money(c.spend, currency);
      case "purchaseValue":
        return money(c.purchaseValue, currency);
      case "impressions":
        return int(c.impressions);
      case "linkClicks":
        return int(c.linkClicks);
      case "purchases":
        return int(c.purchases);
      default:
        return "";
    }
  }

  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--card)] p-4">
      <h2 className="mb-3 text-sm font-semibold text-[var(--text)]">
        캠페인별 성과{" "}
        <span className="font-normal text-[var(--muted)]">
          (열 머리글 클릭 시 정렬)
        </span>
      </h2>
      {rows.length === 0 ? (
        <div className="py-10 text-center text-sm text-[var(--muted)]">
          표시할 캠페인이 없습니다.
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b border-[var(--border)] text-left text-[var(--muted)]">
                {COLUMNS.map((col) => {
                  const active = col.key === sortKey;
                  return (
                    <th
                      key={col.key}
                      className={`px-3 py-2 font-medium ${
                        col.numeric ? "text-right" : "text-left"
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => onSort(col.key)}
                        className={`inline-flex items-center gap-1 transition hover:text-[var(--text)] ${
                          active ? "text-brand" : ""
                        }`}
                      >
                        {col.label}
                        <span className="text-[10px]">
                          {active ? (dir === "asc" ? "▲" : "▼") : "↕"}
                        </span>
                      </button>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody>
              {rows.map((c) => (
                <tr
                  key={c.id}
                  className="border-b border-[var(--border)] last:border-0"
                >
                  <td className="max-w-[240px] truncate px-3 py-3 font-medium text-[var(--text)]">
                    {c.name}
                  </td>
                  <td className="px-3 py-3 text-[var(--muted)]">
                    {c.accountName}
                  </td>
                  {(
                    [
                      "spend",
                      "impressions",
                      "linkClicks",
                      "purchases",
                      "purchaseValue",
                    ] as SortKey[]
                  ).map((key) => {
                    const v = c[key];
                    return (
                      <td
                        key={key}
                        className={`px-3 py-3 text-right tabular-nums ${
                          v === null ? "text-[var(--muted)]" : ""
                        }`}
                      >
                        {cell(c, key)}
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
