import { NextResponse } from "next/server";
import { getInsights } from "@/lib/meta";

export const dynamic = "force-dynamic"; // 매 요청 실시간

export async function GET() {
  try {
    const data = await getInsights();
    return NextResponse.json(data, {
      headers: { "Cache-Control": "no-store" },
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "unknown error";
    return NextResponse.json(
      { error: message, campaigns: [], live: false },
      { status: 500 }
    );
  }
}
