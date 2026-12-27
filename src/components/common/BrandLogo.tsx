import { cn } from "../../lib/cn.js";

interface BrandLogoProps {
  className?: string;
  compact?: boolean;
  variant?: "horizontal" | "stacked";
}

function BrandMonogram({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      <path
        d="M11.5 24.5L16 29L12.5 32L16 35L11.5 39.5L4 32L11.5 24.5Z"
        fill="#C66B47"
      />
      <path
        d="M39 11L32 4L14 22L24 32L14 42L32 60L39 53L34.5 48.5L32 51L23 42L33 32L23 22L32 13L34.5 15.5L39 11Z"
        className="fill-[#1D323E] dark:fill-[#F4F0E6]"
      />
      <path
        d="M43 15L51 23C42.5 26 42.5 38 51 41L43 49L36.5 42.5L32.5 46.5L27.5 41.5L37 32L27.5 22.5L32.5 17.5L36.5 21.5L43 15Z"
        fill="#DF9F42"
      />
      <path
        d="M54 26L60 32L54 38C46.5 36.5 46.5 27.5 54 26Z"
        fill="#669A8A"
      />
    </svg>
  );
}

export function BrandLogo({
  className,
  compact = false,
  variant = "horizontal",
}: BrandLogoProps) {
  if (variant === "stacked") {
    return (
      <span
        dir="ltr"
        className={cn("inline-flex flex-col items-center text-center select-none", className)}
      >
        <BrandMonogram className="h-16 w-16 sm:h-20 sm:w-20" />
        <span className="font-display text-ink mt-1 text-3xl leading-none font-semibold tracking-tight sm:text-4xl">
          Eleya&apos;s
        </span>
        <span className="my-2 flex w-36 items-center gap-3" aria-hidden="true">
          <span className="h-px flex-1 bg-[#DF9F42]" />
          <span className="h-px flex-1 bg-[#DF9F42]" />
        </span>
        <span className="text-ink-secondary text-xs font-medium tracking-[0.14em] uppercase">
          Family Arts
        </span>
      </span>
    );
  }

  return (
    <span dir="ltr" className={cn("inline-flex items-center gap-2.5 select-none", className)}>
      <BrandMonogram className="h-9 w-9 sm:h-10 sm:w-10" />
      {!compact && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-ink text-xl font-semibold tracking-tight sm:text-2xl">
            Eleya&apos;s
          </span>
          <span className="text-ink-muted mt-0.5 text-[10px] font-medium tracking-[0.12em] uppercase">
            Family Arts
          </span>
        </span>
      )}
    </span>
  );
}