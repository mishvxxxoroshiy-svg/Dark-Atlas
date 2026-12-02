import { timingSafeEqual } from "node:crypto";
import { NextResponse } from "next/server";
import { registerUser, setSessionCookie } from "@/lib/auth";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  const username = typeof body?.username === "string" ? body.username : "";
  const password = typeof body?.password === "string" ? body.password : "";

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
