import type { Metadata } from "next";
import { Section } from "@/components/ui/Section";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = {
  title: "서비스",
  description: `${siteConfig.name} 비즈니스·방송·의료 통역 서비스`,
};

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
