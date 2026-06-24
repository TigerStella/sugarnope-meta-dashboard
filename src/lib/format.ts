import type { Currency } from "./data";

const SYMBOL: Record<Currency, string> = {
  KRW: "₩",
  USD: "$",
};

/** 통화 표기 일관: KRW=₩, USD=$ */
export function money(
  value: number | null | undefined,
  currency: Currency = "KRW"
): string {
  if (value === null || value === undefined) return "미집계";
  const symbol = SYMBOL[currency];
  // KRW는 소수점 없음, USD는 소수점 2자리
  const digits = currency === "USD" ? 2 : 0;
  return `${symbol}${value.toLocaleString("ko-KR", {
    minimumFractionDigits: digits,
    maximumFractionDigits: digits,
  })}`;
}

export function int(value: number | null | undefined): string {
  if (value === null || value === undefined) return "미집계";
  return value.toLocaleString("ko-KR");
}

export function percent(value: number | null | undefined, digits = 2): string {
  if (value === null || value === undefined) return "미집계";
  return `${value.toFixed(digits)}%`;
}

export function ratio(value: number | null | undefined, digits = 2): string {
  if (value === null || value === undefined) return "미집계";
  return `${value.toFixed(digits)}x`;
}
