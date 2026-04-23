"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";
import logoImg from "@/app/logo.jpg";
import { useI18n } from "@/components/i18n/I18nProvider";
import { type Locale } from "@/lib/i18n";
import { mainNav } from "@/lib/nav";
import { siteConfig } from "@/lib/site";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const { locale, dict } = useI18n();

  const close = useCallback(() => setOpen(false), []);

  const toggleLocale = useCallback(async () => {
    const next: Locale = locale === "ko" ? "ja" : "ko";
    await fetch("/api/locale", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ locale: next }),
    });
    router.refresh();
  }, [locale, router]);

  useEffect(() => {
    const t = window.setTimeout(() => setOpen(false), 0);
    return () => window.clearTimeout(t);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const id = requestAnimationFrame(() => firstLinkRef.current?.focus());
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("keydown", onKey);
    return () => {
      cancelAnimationFrame(id);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/80">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-bold tracking-tight text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          <Image
            src={logoImg}
            alt=""
            width={120}
            height={120}
            className="h-15 w-15 shrink-0 object-contain"
            sizes="40px"
            quality={100}
            unoptimized
            priority
          />
          <span>{siteConfig.name}</span>
        </Link>

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label={dict.header.primaryNavLabel}
        >
          {mainNav.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-lg px-3 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                  active ? "text-accent" : "text-foreground hover:text-accent"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={toggleLocale}
            className="hidden h-10 items-center justify-center rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:inline-flex"
            aria-label={dict.common.language}
          >
            {locale === "ko" ? dict.header.switchToJa : dict.header.switchToKo}
          </button>

          <button
            ref={triggerRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            id="mobile-menu-button"
            onClick={() => setOpen((v) => !v)}
          >
            <span className="sr-only">
              {open ? dict.header.closeMenu : dict.header.openMenu}
            </span>
            <span aria-hidden className="flex flex-col gap-1.5">
              <span
                className={`block h-0.5 w-5 bg-foreground transition-transform ${open ? "translate-y-2 rotate-45" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-opacity ${open ? "opacity-0" : ""}`}
              />
              <span
                className={`block h-0.5 w-5 bg-foreground transition-transform ${open ? "-translate-y-2 -rotate-45" : ""}`}
              />
            </span>
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        hidden={!open}
        className={`border-t border-border bg-white md:hidden ${open ? "block" : "hidden"}`}
      >
        <div className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-4">
          <button
            type="button"
            onClick={toggleLocale}
            className="inline-flex h-11 items-center justify-center rounded-lg border border-border px-3 text-sm font-medium text-foreground transition-colors hover:bg-black/[0.03] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            aria-label={dict.common.language}
          >
            {locale === "ko" ? dict.header.switchToJa : dict.header.switchToKo}
          </button>

          <nav aria-label={dict.header.mobileNavLabel} className="flex flex-col gap-1">
          {mainNav.map((item, i) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={i === 0 ? firstLinkRef : undefined}
                className={`rounded-lg px-3 py-3 text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 ${
                  active ? "bg-black/[0.04] text-accent" : "text-foreground"
                }`}
                aria-current={active ? "page" : undefined}
              >
                {dict.nav[item.key]}
              </Link>
            );
          })}
          </nav>
        </div>
      </div>
    </header>
  );
}
