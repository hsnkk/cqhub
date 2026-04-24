import { Section } from "@/components/ui/Section";
import {
  portfolioCategoryOrder,
  portfolioCategorySlug,
  portfolioItems,
  type PortfolioCategory,
} from "@/lib/portfolio-data";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "분야별 경력",
  description:
    "CQ HUB 통역 에이전시의 비즈니스·방송·촬영·의료·전시 등 분야별 대표 경력 요약. 상세 레퍼런스는 문의 시 안내합니다.",
  path: "/portfolio",
});

function itemsByCategory(category: PortfolioCategory) {
  return portfolioItems.filter((item) => item.category === category);
}

export default async function PortfolioPage() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  const isJa = locale === "ja";
  return (
    <div className="bg-white">
      <Section
        title={dict.pages.portfolio.title}
        eyebrow={dict.pages.portfolio.eyebrow}
        className="pt-14 md:pt-20"
      >
        <p className="-mt-4 mb-10 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
          {dict.pages.portfolio.lead}
        </p>
        <div className="grid gap-6 sm:gap-8 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {portfolioCategoryOrder.map((category) => {
            const colId = `portfolio-col-${portfolioCategorySlug[category]}`;
            return (
              <section
                key={category}
                aria-labelledby={colId}
                className="flex flex-col rounded-2xl border border-border bg-[#f7f8fa] p-4 shadow-sm ring-1 ring-black/[0.03] sm:p-5 xl:p-4"
              >
                <h2
                  id={colId}
                  className="mb-4 border-l-[3px] border-accent pl-3 text-base font-semibold leading-snug tracking-tight text-foreground xl:text-[15px]"
                >
                  {dict.pages.portfolio.categoryLabels[category]}
                </h2>
                <ul className="flex min-h-0 flex-1 flex-col gap-3">
                  {itemsByCategory(category).map((item) => (
                    <li
                      key={item.id}
                      className="flex flex-col rounded-xl border border-border/80 bg-white p-4 shadow-sm xl:p-3.5"
                    >
                      <h3 className="text-[17px] font-semibold leading-snug text-foreground xl:text-[15px]">
                        {isJa ? item.titleJa ?? item.title : item.title}
                      </h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-muted xl:text-sm">
                        {isJa ? item.descriptionJa ?? item.description : item.description}
                      </p>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Section>
    </div>
  );
}
