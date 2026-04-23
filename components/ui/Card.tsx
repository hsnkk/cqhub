import Link from "next/link";

type CardProps = {
  title: string;
  subTitle?: string;
  description: string;
  href?: string;
  className?: string;
  footer?: React.ReactNode;
};

export function Card({
  title,
  subTitle,
  description,
  href,
  className = "",
  footer,
}: CardProps) {
  const inner = (
    <>
      <h3 className="text-[20px] font-semibold leading-tight text-foreground">{title}</h3>
      {subTitle && (
        <p className="mt-1 text-[16px] font-medium leading-tight text-muted">
          {subTitle}
        </p>
      )}
      <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
      {footer && <div className="mt-4">{footer}</div>}
    </>
  );

  const boxClass = `block rounded-xl border border-border bg-white p-6 shadow-sm transition-shadow hover:shadow-md ${className}`.trim();

  if (href) {
    return (
      <Link href={href} className={`${boxClass} group`}>
        {inner}
        <span className="mt-4 inline-flex text-sm font-semibold text-accent group-hover:underline">
          자세히
        </span>
      </Link>
    );
  }

  return <div className={boxClass}>{inner}</div>;
}
