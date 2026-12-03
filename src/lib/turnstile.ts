import { createHash, randomUUID } from "node:crypto";

const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";
const MAX_TOKEN_LENGTH = 2048;

type TurnstileResult = {
  success?: boolean;
  hostname?: string;
  action?: string;
  challenge_ts?: string;
  "error-codes"?: string[];
};

export type RegistrationCaptchaResult =
  | { ok: true; mode: "turnstile" | "development" }
  | { ok: false; reason: "missing-token" | "not-configured" | "invalid-token" | "verification-unavailable" };

function allowedHostnames(): string[] {
  return (process.env.TURNSTILE_ALLOWED_HOSTNAMES ?? "")
    .split(",")
    .map((host) => host.trim().toLowerCase())
    .filter(Boolean);
}

export async function verifyRegistrationCaptcha(
  token: string,
  remoteIp?: string
): Promise<RegistrationCaptchaResult> {
  const secret = process.env.TURNSTILE_SECRET_KEY;

  // Local development may run without external credentials. Production never bypasses.
  if (!secret && process.env.NODE_ENV !== "production") {
    return { ok: true, mode: "development" };
  }
  if (!secret) return { ok: false, reason: "not-configured" };
  if (!token || token.length > MAX_TOKEN_LENGTH) {
    return { ok: false, reason: "missing-token" };
  }

  const body = new URLSearchParams({
    secret,
    response: token,
    idempotency_key: randomUUID(),
  });
  if (remoteIp && remoteIp.length <= 64) body.set("remoteip", remoteIp);

  let result: TurnstileResult;
  try {
    const response = await fetch(VERIFY_URL, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
      signal: AbortSignal.timeout(8_000),
      cache: "no-store",
    });
    if (!response.ok) return { ok: false, reason: "verification-unavailable" };
    result = (await response.json()) as TurnstileResult;
  } catch {
    return { ok: false, reason: "verification-unavailable" };
  }

  if (!result.success || result.action !== "register") {
    return { ok: false, reason: "invalid-token" };
  }

  const hostAllowlist = allowedHostnames();
  if (hostAllowlist.length > 0) {
    const hostname = result.hostname?.toLowerCase();
    if (!hostname || !hostAllowlist.includes(hostname)) {
      return { ok: false, reason: "invalid-token" };
    }
  }

  // Keep a digest utility available for a future persistent one-time verification ledger.
  // Turnstile itself also enforces token expiry and single redemption.
  createHash("sha256").update(token).digest();
  return { ok: true, mode: "turnstile" };
}
