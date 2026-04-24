import type { MetadataRoute } from "next";
import { getSiteUrl } from "@/lib/site";

/** 검색엔진용 공개 페이지만 나열 (/api 등 제외) */
export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const paths = ["", "/about", "/contact", "/portfolio", "/service"] as const;

  return paths.map((path) => {
    const url = path === "" ? base : `${base}${path}`;
    return {
      url,
      lastModified: new Date(),
      changeFrequency: path === "" ? "weekly" : "monthly",
      priority: path === "" ? 1 : 0.8,
    };
  });
}
