import { Hero } from "@/components/home/Hero";
import { HomeCTA } from "@/components/home/HomeCTA";
import { ServicePreview } from "@/components/home/ServicePreview";
import { StrengthGrid } from "@/components/home/StrengthGrid";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "한일 통역·동시통역 전문 에이전시",
  description:
    "CQ HUB(씨큐허브)는 비즈니스·방송·촬영·의료 등 현장 중심 한일 통역을 제공합니다. 동시통역·순차통역·수행통역, 인천·수도권 및 일본 현지 출장 대응. 견적·일정은 문의 페이지에서 안내합니다.",
  path: "/",
});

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
