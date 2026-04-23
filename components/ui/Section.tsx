type SectionProps = {
  id?: string;
  title?: string;
  eyebrow?: string;
  /** 제목(h2)에만 적용. 예: 분야 강조 색상 */
  titleClassName?: string;
  /** 섹션 헤더(eyebrow/title 래퍼) 간격 조정 */
  headerClassName?: string;
  children: React.ReactNode;
  className?: string;
  containerClassName?: string;
};

export function Section({
  id,
  title,
  eyebrow,
  titleClassName,
  headerClassName,
  children,
  className = "",
  containerClassName = "",
}: SectionProps) {
  return (
    <section
      id={id}
      className={`py-16 md:py-24 ${className}`.trim()}
      aria-labelledby={title ? `${id ?? title}-heading` : undefined}
    >
      <div
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${containerClassName}`.trim()}
      >
        {(eyebrow || title) && (
          <header className={(headerClassName ?? "mb-10 md:mb-14").trim()}>
            {eyebrow && (
              <p className="mb-2 text-sm font-semibold uppercase tracking-wide text-accent">
                {eyebrow}
              </p>
            )}
            {title && (
              <h2
                id={id ? `${id}-heading` : `${title}-heading`}
                className={`text-2xl font-semibold tracking-tight md:text-3xl ${titleClassName ?? "text-foreground"}`}
              >
                {title}
              </h2>
            )}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}
