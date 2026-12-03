import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { askAi } from "@/lib/ai-engine";
import { db, save } from "@/lib/store";

const MAX_BODY_BYTES = 8 * 1024;
const SUPPORTED_LOCALES = new Set(["ru", "en", "kk"]);

export async function POST(request: Request) {
  // AI requests consume provider quota, so they are available only to signed-in users.
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > MAX_BODY_BYTES) {
    return NextResponse.json({ ok: false, reason: "payload-too-large" }, { status: 413 });
  }

  const body = await request.json().catch(() => null);
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, reason: "bad-request" }, { status: 400 });
  }

  const question = typeof body.question === "string" ? body.question : "";
  const requestedLocale = typeof body.locale === "string" ? body.locale : "ru";
  const locale = SUPPORTED_LOCALES.has(requestedLocale) ? requestedLocale : "ru";

  const result = await askAi(question, locale);

  const logEntry = {
    id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
    at: new Date().toISOString(),
    module: "ask",
    provider: result.ok ? result.provider : result.reason,
    ok: result.ok,
  };
  db().aiLog.push(logEntry);
  if (db().aiLog.length > 200) db().aiLog.splice(0, db().aiLog.length - 200);
  save();

  if (result.ok) {
    return NextResponse.json({ ok: true, provider: result.provider, answer: result.answer });
  }
  return NextResponse.json(
    { ok: false, reason: result.reason },
    { status: result.reason === "bad-question" ? 400 : 503 }
  );
}
