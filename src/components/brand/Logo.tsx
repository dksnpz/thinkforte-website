import { cn } from "@/lib/utils";

type LogoVariant = "full" | "wordmark" | "mark";

interface LogoProps {
  variant?: LogoVariant;
  className?: string;
  showTagline?: boolean;
}

/**
 * THINK FORTE identity, rebuilt as vector + type so it renders crisply
 * in white on the dark theme. `currentColor` drives the mark color.
 */
export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 56 56"
      className={cn("h-8 w-8", className)}
      fill="currentColor"
      role="img"
      aria-label="THINK FORTE"
    >
      {/* T */}
      <rect x="3" y="8" width="31" height="8" />
      <rect x="15" y="8" width="8" height="40" />
      {/* F */}
      <rect x="30" y="16" width="23" height="8" />
      <rect x="30" y="16" width="8" height="32" />
      <rect x="30" y="29" width="16" height="7" />
    </svg>
  );
}

export function Logo({
  variant = "wordmark",
  className,
  showTagline = false,
}: LogoProps) {
  if (variant === "mark") {
    return <LogoMark className={className} />;
  }

  return (
    <span className={cn("inline-flex items-center gap-3 text-fg", className)}>
      <LogoMark className="h-7 w-7 shrink-0" />
      <span className="h-7 w-px bg-line-strong" aria-hidden />
      <span className="flex flex-col leading-none">
        <span className="flex items-baseline gap-[0.12em] text-[1.05rem] md:text-[1.2rem]">
          <span className="font-medium tracking-[0.22em]">THINK</span>
          <span className="font-extrabold tracking-[0.16em]">FORTE</span>
        </span>
        {(showTagline || variant === "full") && (
          <span className="mt-1 text-[0.5rem] font-medium uppercase tracking-[0.28em] text-faint md:text-[0.55rem]">
            Strong Surfaces. Lasting Performance.
          </span>
        )}
      </span>
    </span>
  );
}
