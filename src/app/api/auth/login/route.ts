import { NextResponse } from "next/server";
import { setSessionCookie, verifyLogin } from "@/lib/auth";
import { readJsonBody } from "@/lib/request";

export async function POST(request: Request) {
  const parsed = await readJsonBody(request, 8 * 1024);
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

  const user = await verifyLogin(username, password);
  if (!user) {
    return NextResponse.json({ error: "invalid-credentials" }, { status: 401 });
  }
  await setSessionCookie(user.id);
  return NextResponse.json({ user });
}
