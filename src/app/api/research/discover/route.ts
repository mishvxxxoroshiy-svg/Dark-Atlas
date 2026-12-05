import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { readJsonBody } from "@/lib/request";
import { discoverPublicSources } from "@/lib/research/discovery";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  const user = await currentUser();
  if (!user) return NextResponse.json({ ok: false, error: "unauthorized" }, { status: 401 });

  const parsed = await readJsonBody(request, 4 * 1024);
  if (!parsed.ok) return NextResponse.json({ ok: false, error: parsed.reason }, { status: parsed.reason === "too-large" ? 413 : 400 });
  if (!parsed.value || typeof parsed.value !== "object" || Array.isArray(parsed.value)) {
    return NextResponse.json({ ok: false, error: "bad-request" }, { status: 400 });
  }

  const query = typeof (parsed.value as Record<string, unknown>).query === "string"
    ? (parsed.value as Record<string, unknown>).query as string
    : "";
  if (query.trim().length < 3 || query.length > 180) {
    return NextResponse.json({ ok: false, error: "invalid-query" }, { status: 400 });
  }

  try {
    const sources = await discoverPublicSources(query);
    return NextResponse.json({ ok: true, sources, note: "metadata-discovery-only" });
  } catch {
    return NextResponse.json({ ok: false, error: "providers-unavailable" }, { status: 503 });
  }
}
