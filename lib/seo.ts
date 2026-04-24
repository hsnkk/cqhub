import type { Metadata } from "next";
import { getSiteUrl, siteConfig } from "@/lib/site";

type PageMetaInput = {
  /** `<title>` 및 OG title (template 적용 전 기본 문구) */
  title: string;
  description: string;
  /** 사이트 루트 기준 경로, 예: `/about` */
  path: string;
};

/**
 * 페이지별 title / description / canonical / OG·Twitter 기본값
 */
export function pageMetadata({ title, description, path }: PageMetaInput): Metadata {
  const pathname = path === "" ? "/" : path.startsWith("/") ? path : `/${path}`;
  const url = `${getSiteUrl()}${pathname === "/" ? "" : pathname}`;

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title: `${title} | ${siteConfig.name}`,
      description,
      url,
      siteName: siteConfig.name,
      locale: "ko_KR",
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | ${siteConfig.name}`,
      description,
    },
  };
}
