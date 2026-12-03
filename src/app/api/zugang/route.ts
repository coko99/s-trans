import { timingSafeEqual } from "crypto";
import { NextResponse } from "next/server";
import { GATE_COOKIE, gateToken, safeNextPath } from "@/lib/gate";

const PASSWORD = process.env.GATE_PASSWORD || "1706";
const attempts = new Map<string, { count: number; reset: number }>();

function sameSecret(input: string, expected: string) {
  const left = Buffer.from(input);
  const right = Buffer.from(expected);
  if (left.length !== right.length) {
    timingSafeEqual(right, right);
    return false;
  }
  return timingSafeEqual(left, right);
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  const now = Date.now();
  const slot = attempts.get(ip);
  if (slot && slot.reset > now && slot.count >= 8) {
    return NextResponse.json(
      { ok: false, error: "tooMany" },
      { status: 429 },
    );
  }

  let password = "";
  let next = "/de";
  try {
    const body = (await request.json()) as { password?: unknown; next?: unknown };
    password = typeof body.password === "string" ? body.password : "";
    next = safeNextPath(typeof body.next === "string" ? body.next : undefined);
  } catch {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 400 });
  }

  if (!sameSecret(password, PASSWORD)) {
    if (!slot || slot.reset < now) attempts.set(ip, { count: 1, reset: now + 15 * 60 * 1000 });
    else slot.count += 1;
    return NextResponse.json({ ok: false, error: "wrong" }, { status: 401 });
  }

  const response = NextResponse.json({ ok: true, next });
  response.cookies.set(GATE_COOKIE, await gateToken(), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 60,
  });
  return response;
}
