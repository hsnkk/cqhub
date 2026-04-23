import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { HomeCTA } from "@/components/home/HomeCTA";
import { ServicePreview } from "@/components/home/ServicePreview";
import { StrengthGrid } from "@/components/home/StrengthGrid";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "홈",
  description: siteConfig.description,
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <StrengthGrid />
      <ServicePreview />
      
      <HomeCTA />
    </>
  );
}
