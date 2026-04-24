import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { StickyMobileCTA } from "@/components/layout/StickyMobileCTA";
import { I18nProvider } from "@/components/i18n/I18nProvider";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { getSiteUrl, siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${siteConfig.name} | 한일 통역·동시통역 에이전시`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: [
    "씨큐허브",
    "CQHUB",
    "일본어통역",
    "순차통역",
    "동시통역",
    "비지니스통역",
    "일본수행",
    "일본비지니스",
    "전문통역",
    "韓国語通訳",
    "逐次通訳",
    "同時通訳",
    "ビジネス通訳",
    "韓国行き",
    "韓国ビジネス",
    "専門通訳",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: siteConfig.name,
    title: `${siteConfig.name} | 한일 통역·동시통역`,
    description: siteConfig.description,
    url: getSiteUrl(),
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} | 한일 통역·동시통역`,
    description: siteConfig.description,
  },
  robots: { index: true, follow: true },
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  return (
    <html lang={locale} className="h-full">
      <body className="flex min-h-full flex-col">
        <I18nProvider locale={locale} dict={dict}>
          <a href="#main" className="skip-link">
            {dict.common.skipToMain}
          </a>
          <Header />
          <main id="main" className="flex-1 pb-24 md:pb-0">
            {children}
          </main>
          <Footer />
          <StickyMobileCTA label={dict.home.contactCta} />
        </I18nProvider>
        <Analytics />
      </body>
    </html>
  );
}
