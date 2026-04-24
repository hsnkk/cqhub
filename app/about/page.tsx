import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata = pageMetadata({
  title: "대표소개",
  description:
    "CQ HUB 대표 최찬규 소개. 일본 현지 실무·대기업 통번역 경험을 바탕으로 한일 비즈니스·전문 분야 통역을 제공합니다.",
  path: "/about",
});

export default async function AboutPage() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  return (
    <div className="bg-white">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 py-16 md:grid-cols-[minmax(0,340px)_1fr] md:items-start md:gap-16 md:py-24 lg:px-8">
        <figure className="md:sticky md:top-24">
          {/* <div
            className="aspect-[4/5] w-full max-w-sm overflow-hidden rounded-2xl bg-gradient-to-br from-[#e8e8e8] to-[#c8c8c8] shadow-sm ring-1 ring-black/5 md:mx-0"
            aria-label="대표 프로필 이미지 자리 — public/profile.jpg 로 교체 가능"
          >
            <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
              <span className="text-sm font-semibold uppercase tracking-widest text-muted">
                Profile
              </span>
              <span className="mt-2 text-2xl font-bold text-foreground">최찬규</span>
              <span className="mt-1 text-sm text-muted">이미지 준비 시 이 영역에 표시</span>
            </div>
          </div>
          <figcaption className="mt-3 text-center text-xs text-muted md:text-left">
            <code className="rounded bg-black/[0.04] px-1.5 py-0.5 text-[11px]">
              public/profile.jpg
            </code>{" "}
            를 추가하면 자동 연동할 수 있습니다.
          </figcaption> */}
        </figure>

        <article className="min-w-0">
          <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
            최찬규 Choi ChanGyu
          </h1>
          <p className="mt-2 text-base font-semibold text-accent">
            {siteConfig.name} / {dict.pages.about.roleLine}
          </p>
          <ul className="mt-8 space-y-3 text-[15px] leading-relaxed text-muted">
            {dict.pages.about.bullets.map((b) => (
              <li key={b}>{b}</li>
            ))}
          </ul>
          <blockquote className="mt-10 border-l-4 border-accent pl-5 text-lg font-medium leading-relaxed text-foreground md:text-xl">
            {dict.pages.about.quote}
          </blockquote>
          <p className="mt-8 text-[15px] leading-relaxed text-muted">
            {dict.pages.about.bodyLines.map((line, i) => (
              <span key={i}>
                {line}
                <br />
                {i === 1 || i === 2 || i === 3 || i === 4 ? <br /> : null}
              </span>
            ))}
          </p>
        </article>
      </div>
    </div>
  );
}
