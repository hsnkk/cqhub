import { cookies, headers } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export const LOCALE_COOKIE = "cqhub_locale";

/**
 * 언어 결정 순서
 * 1) 사용자가 직접 고른 언어(쿠키)
 * 2) 접속 국가가 일본(Vercel이 넣어주는 x-vercel-ip-country 헤더) → 일본어
 * 3) 브라우저 첫 번째 선호 언어가 일본어(Accept-Language) → 일본어
 * 4) 기본값(한국어)
 */
export async function getRequestLocale(): Promise<Locale> {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  if (v && isLocale(v)) return v;

  const h = await headers();
  const country = h.get("x-vercel-ip-country")?.toUpperCase();
  if (country === "JP") return "ja";

  const primaryLang = h.get("accept-language")?.split(",")[0]?.trim().toLowerCase();
  if (primaryLang?.startsWith("ja")) return "ja";

  return defaultLocale;
}
