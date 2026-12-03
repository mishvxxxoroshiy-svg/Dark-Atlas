import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { registerUser, setSessionCookie } from "@/lib/auth";
import { verifyRegistrationCaptcha } from "@/lib/turnstile";
import { readJsonBody } from "@/lib/request";

const MAX_BODY_BYTES = 8 * 1024;

export async function POST(request: Request) {
  const parsed = await readJsonBody(request, MAX_BODY_BYTES);
  if (!parsed.ok) {
    const status = parsed.reason === "too-large" ? 413 : 400;
    return NextResponse.json({ error: parsed.reason }, { status });
  }
  const body = parsed.value;
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "bad-request" }, { status: 400 });
  }

  const data = body as Record<string, unknown>;
  const username = typeof data.username === "string" ? data.username : "";
  const password = typeof data.password === "string" ? data.password : "";
  const captchaToken = typeof data.captchaToken === "string" ? data.captchaToken : "";

  // Only trust the edge-provided address; arbitrary X-Forwarded-For values are client-spoofable.
  const remoteIp = request.headers.get("cf-connecting-ip") ?? undefined;
  const captcha = await verifyRegistrationCaptcha(captchaToken, remoteIp);
  if (!captcha.ok) {
    const status = captcha.reason === "not-configured" || captcha.reason === "verification-unavailable" ? 503 : 400;
    return NextResponse.json({ error: "captcha-required" }, { status });
  }

  const configuredToken = process.env.ADMIN_BOOTSTRAP_TOKEN;
  const suppliedToken = request.headers.get("x-admin-bootstrap-token") ?? "";
  const expected = configuredToken ? Buffer.from(configuredToken) : Buffer.alloc(0);
  const supplied = Buffer.from(suppliedToken);
  const bootstrapAdmin =
    expected.length > 0 &&
    supplied.length === expected.length &&
    timingSafeEqual(supplied, expected);

  if (suppliedToken && !bootstrapAdmin) {
    return NextResponse.json({ error: "invalid-bootstrap-token" }, { status: 403 });
  }

  const result = await registerUser(username, password, bootstrapAdmin);
  if (!result.ok) {
    return NextResponse.json({ error: result.error }, { status: 400 });
  }
  await setSessionCookie(result.user.id);
  return NextResponse.json({ user: result.user });
}
