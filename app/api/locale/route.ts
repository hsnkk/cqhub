import { NextResponse } from "next/server";
import { isLocale, type Locale } from "@/lib/i18n";
import { LOCALE_COOKIE } from "@/lib/locale";

export async function POST(req: Request) {
  const body = (await req.json().catch(() => null)) as { locale?: string } | null;
  const nextLocale = body?.locale;
  if (!nextLocale || !isLocale(nextLocale)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const res = NextResponse.json({ ok: true, locale: nextLocale satisfies Locale });
  res.cookies.set(LOCALE_COOKIE, nextLocale, {
    httpOnly: false,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 365,
  });
  return res;
}

