"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";
import { useI18n } from "@/components/i18n/I18nProvider";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

export function Hero() {
  const { dict } = useI18n();
  const [index, setIndex] = useState(0);

  const slides = [
    {
      src: "/images/hero/hero-expo-meeting.jpg",
      alt: dict.home.slideAlt.expoMeeting,
    },
    {
      src: "/images/hero/hero-simultaneous-booth.jpg",
      alt: dict.home.slideAlt.simultaneousBooth,
    },
    {
      src: "/images/hero/hero-seminar-shoot.jpg",
      alt: dict.home.slideAlt.onSiteShoot,
    },
    {
      src: "/images/hero/hero-conference-briefing.jpg",
      alt: dict.home.slideAlt.seminarMeeting,
    },
    {
      src: "/images/hero/hero-sports-interview.jpg",
      alt: dict.home.slideAlt.sportsInterview,
    },
    {
      src: "/images/hero/hero-factory-briefing.jpg",
      alt: dict.home.slideAlt.factoryBriefing,
    },
  ] as const;

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % slides.length);
  }, []);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + slides.length) % slides.length);
  }, []);

  useEffect(() => {
    const t = setInterval(next, 5500);
    return () => clearInterval(t);
  }, [next]);

  return (
    <section className="border-b border-border bg-white" aria-labelledby="hero-heading">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:items-center md:gap-12 md:py-20 lg:px-8">
        <div className="order-2 md:order-1">
          <p className="whitespace-pre-line text-sm font-semibold uppercase tracking-wide text-accent">
            {/* {siteConfig.tagline} */}
          </p>
          <h1
            id="hero-heading"
            className="mt-3 text-4xl font-bold tracking-tight text-foreground md:text-5xl"
          >
            {siteConfig.name}
          </h1>
          <p className="mt-4 text-lg font-medium leading-relaxed text-muted md:text-xl">
            {dict.home.heroLead}
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="/contact" variant="primary" className="sm:min-w-[140px]">
              {dict.home.contactCta}
            </Button>
            {/* <Button href="http://pf.kakao.com/_rTEgG/chat" variant="secondary" className="sm:min-w-[140px]">
              카카오톡문의
            </Button> */}
          </div>
        </div>

        <div className="order-1 md:order-2">
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-[#f2f2f2] shadow-sm ring-1 ring-black/5">
            {slides.map((slide, i) => (
              <Image
                key={slide.src}
                src={slide.src}
                alt={slide.alt}
                fill
                className={`object-cover transition-opacity duration-500 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                sizes="(max-width: 768px) 100vw, 50vw"
                priority={i === 0}
              />
            ))}
            <div
              className="absolute inset-x-0 bottom-0 flex items-center justify-between gap-2 bg-gradient-to-t from-black/50 to-transparent px-3 pb-3 pt-12"
              aria-live="polite"
              aria-atomic="true"
            >
              <span className="sr-only">
                {dict.home.currentSlideLabel
                  .replace("{current}", String(index + 1))
                  .replace("{total}", String(slides.length))}
              </span>
              <div className="flex gap-1.5">
                {slides.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    aria-label={dict.home.goToSlideLabel.replace("{n}", String(i + 1))}
                    aria-current={i === index}
                    className={`h-2 w-2 rounded-full transition-colors ${
                      i === index ? "bg-white" : "bg-white/40 hover:bg-white/70"
                    }`}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </div>
              <div className="flex gap-2">
                <button
                  type="button"
                  aria-label={dict.home.prevImage}
                  className="rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-foreground shadow hover:bg-white"
                  onClick={prev}
                >
                  ‹
                </button>
                <button
                  type="button"
                  aria-label={dict.home.nextImage}
                  className="rounded-lg bg-white/90 px-3 py-1.5 text-sm font-medium text-foreground shadow hover:bg-white"
                  onClick={next}
                >
                  ›
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
