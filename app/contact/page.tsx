import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/ContactForm";
import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

/** Web3Forms 등 외부 HTTPS 호출이 Edge에서 막히거나 불안정한 경우를 줄이기 위해 Node에서 실행 */
export const runtime = "nodejs";

export const metadata: Metadata = {
  title: "문의",
  description: `${siteConfig.name} 통역·상담 문의`,
};

export default async function ContactPage() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  return (
    <div className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24 lg:px-8">
        <h1 className="text-3xl font-bold tracking-tight text-foreground md:text-4xl">
          {dict.pages.contact.title}
        </h1>
        <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-muted md:text-base">
          {dict.pages.contact.lead}
        </p>

        <div className="mt-10 grid items-start gap-12 lg:grid-cols-[1fr_minmax(0,380px)] lg:items-stretch">
          <div className="rounded-2xl border border-border bg-[#fafafa] p-8 md:p-10">
            <h2 className="text-lg font-semibold text-foreground">
              {dict.pages.contact.formTitle}
            </h2>
            <ContactForm />
          </div>

          {/* <aside
            className="flex flex-col lg:justify-center"
            aria-labelledby="contact-quick-heading"
          >
            <div className="rounded-2xl border border-border bg-[#f0f4fa] p-6 shadow-sm ring-1 ring-black/[0.04] md:p-8">
              <h2
                id="contact-quick-heading"
                className="text-center text-lg font-semibold tracking-tight text-foreground"
              >
                빠른 연락
              </h2>
              <p className="mx-auto mt-4 max-w-[28ch] text-center text-[15px] font-medium leading-relaxed text-foreground/85 md:text-base">
                긴급 건은 카카오톡 또는 전화로 연락 주시면 확인 후 회신 드립니다.
              </p>
              <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:flex-wrap sm:justify-center">
                <Button
                  href={siteConfig.kakaoUrl}
                  variant="primary"
                  className="w-full min-w-0 sm:w-auto sm:min-w-[148px]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  카카오톡 문의
                </Button>
                <Button
                  href={`tel:${siteConfig.phoneTel}`}
                  variant="secondary"
                  className="w-full min-w-0 border-foreground/20 bg-white sm:w-auto sm:min-w-[148px]"
                  aria-label={`전화 문의 ${siteConfig.phoneDisplay}`}
                >
                  전화문의
                </Button>
              </div>
            </div>
          </aside> */}
        </div>
      </div>
    </div>
  );
}
