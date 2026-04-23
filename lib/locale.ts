import { cookies } from "next/headers";
import { defaultLocale, isLocale, type Locale } from "@/lib/i18n";

export const LOCALE_COOKIE = "cqhub_locale";

export async function getRequestLocale(): Promise<Locale> {
  const store = await cookies();
  const v = store.get(LOCALE_COOKIE)?.value;
  if (v && isLocale(v)) return v;
  return defaultLocale;
}

