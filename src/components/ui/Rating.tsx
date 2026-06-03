import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: number;
  className?: string;
  showValue?: boolean;
}

export function Rating({
  value,
  count,
  size = 14,
  className,
  showValue = true,
}: RatingProps) {
  const full = Math.round(value);
  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className="flex items-center" aria-label={`Rated ${value} out of 5`}>
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            width={size}
            height={size}
            className={cn(
              i < full ? "fill-accent text-accent" : "fill-transparent text-line-strong"
            )}
          />
        ))}
      </div>
      {showValue && (
        <span className="text-xs text-muted">
          <span className="font-semibold text-fg">{value.toFixed(1)}</span>
          {count !== undefined && <span> ({count})</span>}
        </span>
      )}
    </div>
  );
}
