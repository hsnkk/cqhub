import { dictionaries } from "@/lib/i18n";
import { getRequestLocale } from "@/lib/locale";
import { siteConfig } from "@/lib/site";

export async function Footer() {
  const locale = await getRequestLocale();
  const dict = dictionaries[locale];
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-border bg-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
          <div className="flex flex-col gap-6 sm:flex-row sm:gap-10 lg:gap-14">
            <div>
              <p className="text-lg font-bold">{dict.footer.brandLine}</p>
              <p className="mt-1 max-w-md whitespace-pre-line text-sm leading-relaxed text-muted">
                {dict.footer.businessInfo}
              </p>
            </div>
            <address className="max-w-xs shrink-0 text-sm leading-relaxed text-muted not-italic">
              <span className="sr-only">{dict.footer.addressSr}</span>
              {siteConfig.address}
            </address>
          </div>
          <div className="flex flex-col gap-2 text-sm text-muted sm:flex-row sm:gap-8">
            <a
              href={`mailto:${siteConfig.email}`}
              className="font-medium text-foreground hover:text-accent"
            >
              {siteConfig.email}
            </a>
            <a
              href={`tel:${siteConfig.phoneTel}`}
              className="font-medium text-foreground hover:text-accent"
            >
              {siteConfig.phoneDisplay}
            </a>
          </div>
        </div>
        <p className="mt-10 text-xs text-muted">
          © {year} {siteConfig.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
