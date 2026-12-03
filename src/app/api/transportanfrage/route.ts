import type { Locale } from "@/i18n/config";
import { validateInquiry } from "@/lib/inquiry";
import { sendInquiry } from "@/lib/mail";

const hits = new Map<string, { count: number; reset: number }>();

function clientKey(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function limited(key: string) {
  const now = Date.now();
  const current = hits.get(key);
  if (!current || current.reset < now) {
    hits.set(key, { count: 1, reset: now + 15 * 60 * 1000 });
    return false;
  }
  current.count += 1;
  return current.count > 5;
}

function json(body: unknown, status: number) {
  return Response.json(body, {
    status,
    headers: { "Cache-Control": "no-store" },
  });
}

function requestLocale(input: unknown): Locale {
  if (!input || typeof input !== "object") return "de";
  const value = (input as { locale?: unknown }).locale;
  return value === "en" || value === "sr" ? value : "de";
}

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return json({ ok: false, error: "forbidden" }, 403);
      }
    } catch {
      return json({ ok: false, error: "forbidden" }, 403);
    }
  }

  if (limited(clientKey(request))) {
    return json({ ok: false, error: "rate" }, 429);
  }

  let payload: unknown;
  try {
    const raw = await request.text();
    if (raw.length > 20_000) {
      return json({ ok: false, error: "tooLarge" }, 413);
    }
    payload = JSON.parse(raw);
  } catch {
    return json({ ok: false, error: "unreadable", fields: {} }, 400);
  }

  const parsed = validateInquiry(payload);
  if (!parsed.ok) {
    if (parsed.rejected) {
      return json({ ok: false, error: "rejected" }, 400);
    }
    return json({ ok: false, error: "validation", fields: parsed.fields }, 422);
  }

  const sent = await sendInquiry(parsed.value, requestLocale(payload));
  if (sent.ok) {
    return json({ ok: true }, 200);
  }

  if (sent.reason === "not_configured") {
    return json({ ok: false, error: "mail_not_configured" }, 503);
  }

  return json({ ok: false, error: "mail_failed" }, 502);
}
