import Link from "next/link";

type StickyMobileCTAProps = {
  label: string;
};

export function StickyMobileCTA({ label }: StickyMobileCTAProps) {
  return (
    <div className="pointer-events-none fixed inset-x-0 bottom-0 z-40 px-4 pb-[max(1rem,env(safe-area-inset-bottom))] md:hidden">
      <div className="pointer-events-auto mx-auto max-w-md">
        <Link
          href="/contact#form"
          className="flex w-full items-center justify-center rounded-xl bg-accent py-3.5 text-[15px] font-semibold text-accent-fg shadow-lg ring-1 ring-black/5 transition-colors hover:bg-[#2563c4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
        >
          {label}
        </Link>
      </div>
    </div>
  );
}
