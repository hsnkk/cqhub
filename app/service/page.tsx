import { Section } from "@/components/ui/Section";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "서비스 안내",
  description:
    "동시통역·순차통역·수행통역, 비즈니스·방송·의료 통역 등 CQ HUB 서비스 개요. 현장 맞춤 통역 지원과 일정 문의 방법을 안내합니다.",
  path: "/service",
});

export default async function ServicePage() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  const sections = dict.pages.service.sections;
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-14 md:py-20 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {dict.pages.service.title}
        </h1>
        <hr className="mt-3 border-border" />
      </div>

      {sections.map((sec, i) => (
        <Section
          key={sec.id}
          id={sec.id}
          title={sec.title}
          headerClassName="mb-5 md:mb-6"
          className={[
            i % 2 === 1 ? "bg-[#fafafa]" : "",
            i === 0 ? "pt-5 pb-9 md:pt-6 md:pb-10" : "py-10 md:py-12",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <ul className="max-w-2xl list-inside list-disc space-y-2 text-[15px] leading-relaxed text-muted marker:text-accent">
            {sec.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
        </Section>
      ))}
    </div>
  );
}
