"use client";

import { useState } from "react";
import { Star } from "lucide-react";

type StarRatingProps = {
  value?: number | null;
  onChange?: (value: number) => void;
  readonly?: boolean;
  disabled?: boolean;
  size?: number;
  className?: string;
  label?: string;
};

export default function StarRating({
  value = null,
  onChange,
  readonly = false,
  disabled = false,
  size = 34,
  className = "",
  label,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const activeValue = hovered ?? value ?? 0;
  const interactive = !readonly && !disabled;

  return (
    <div className={`space-y-2 ${className}`.trim()}>
      <div className="flex items-center gap-1.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const active = star <= activeValue;

          if (!interactive) {
            return (
              <span key={star} className="inline-flex p-1.5">
                <Star
                  size={size}
                  className={active ? "fill-amber-400 text-amber-400" : "text-[var(--os-text)]/25"}
                />
              </span>
            );
          }

          return (
            <button
              key={star}
              type="button"
              onMouseEnter={() => setHovered(star)}
              onMouseLeave={() => setHovered(null)}
              onClick={() => onChange?.(star)}
              className="cursor-pointer p-1.5 transition hover:scale-[1.02]"
              aria-label={`Rate ${star} out of 5`}
            >
              <Star
                size={size}
                className={active ? "fill-amber-400 text-amber-400" : "text-[var(--os-text)]/25"}
              />
            </button>
          );
        })}
      </div>

      {label ? <div className="text-xs text-[var(--os-text)]/58">{label}</div> : null}
    </div>
  );
}
