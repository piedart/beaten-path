import { NextResponse } from "next/server";

/**
 * Public check that the app is up (use after deploy: curl -sI https://torv.io/api/health).
 */
export function GET() {
  return NextResponse.json({ ok: true }, { status: 200 });
}
