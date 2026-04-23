import { Button } from "@/components/ui/Button";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";

export async function HomeCTA() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  return (
    <section className="border-t border-border bg-black text-white" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-6xl px-4 py-16 text-center md:py-20 lg:px-8">
        <h2 id="cta-heading" className="text-2xl font-semibold tracking-tight md:text-3xl">
          {dict.home.ctaHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-lg text-base leading-relaxed text-white/80 md:text-lg">
          {dict.home.ctaBody}
        </p>
        <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
          <Button
            href="/contact"
            variant="primary"
            className="border-0 bg-accent text-accent-fg hover:bg-[#2563c4] sm:min-w-[140px]"
          >
            {dict.pages.contact.title}
          </Button>
          {/* <Button
            href={siteConfig.kakaoUrl}
            variant="secondary"
            className="sm:min-w-[140px] border-white text-white hover:bg-white/10"
            target="_blank"
            rel="noopener noreferrer"
          >
            카카오톡 문의
          </Button>
          <Button
            href={`tel:${siteConfig.phoneTel}`}
            variant="secondary"
            className="sm:min-w-[140px] border-white text-white hover:bg-white/10"
            aria-label={`전화 문의 ${siteConfig.phoneDisplay}`}
          >
            전화문의
          </Button> */}
        </div>
      </div>
    </section>
  );
}
