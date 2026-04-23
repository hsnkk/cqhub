import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "secondary" | "ghost";

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 text-[15px] font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent text-accent-fg hover:bg-[#2563c4]",
  secondary:
    "border border-foreground bg-transparent text-foreground hover:bg-black/[0.04]",
  ghost: "text-accent hover:underline underline-offset-4 px-0 py-2",
};

type ButtonProps = {
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
} & (
  | ({ href: string } & Omit<ComponentProps<typeof Link>, "className">)
  | ({ href?: undefined } & ComponentProps<"button">)
);

export function Button({ variant = "primary", className = "", ...props }: ButtonProps) {
  const cls = `${baseClass} ${variants[variant]} ${className}`.trim();

  if ("href" in props && props.href) {
    const { href, children, ...linkProps } = props;
    return (
      <Link href={href} className={cls} {...linkProps}>
        {children}
      </Link>
    );
  }

  const { children, type = "button", ...buttonProps } = props as ComponentProps<"button">;
  return (
    <button type={type} className={cls} {...buttonProps}>
      {children}
    </button>
  );
}
