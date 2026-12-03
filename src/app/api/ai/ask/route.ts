import { NextResponse } from "next/server";
import { currentUser } from "@/lib/auth";
import { askAi } from "@/lib/ai-engine";
import { db, save } from "@/lib/store";
import { readJsonBody } from "@/lib/request";

const MAX_BODY_BYTES = 8 * 1024;
const SUPPORTED_LOCALES = new Set(["ru", "en", "kk"]);

export async function POST(request: Request) {
  // AI requests consume provider quota, so they are available only to signed-in users.
  const user = await currentUser();
  if (!user) {
    return NextResponse.json({ ok: false, reason: "unauthorized" }, { status: 401 });
  }

  const parsed = await readJsonBody(request, MAX_BODY_BYTES);
  if (!parsed.ok) {
    const status = parsed.reason === "too-large" ? 413 : 400;
    return NextResponse.json({ ok: false, reason: parsed.reason }, { status });
  }
  const body = parsed.value;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ ok: false, reason: "bad-request" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const question = typeof data.question === "string" ? data.question : "";
  const requestedLocale = typeof data.locale === "string" ? data.locale : "ru";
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
