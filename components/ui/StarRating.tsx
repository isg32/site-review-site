"use client";

import { useState } from "react";

type StarRatingProps = {
  value: number;
  onChange?: (value: number) => void;
  readOnly?: boolean;
  size?: number;
};

export default function StarRating({
  value,
  onChange,
  readOnly = false,
  size = 20,
}: StarRatingProps) {
  const [hovered, setHovered] = useState<number | null>(null);
  const display = hovered ?? value;

  return (
    <div className="flex items-center gap-1" role={readOnly ? undefined : "radiogroup"}>
      {[1, 2, 3, 4, 5].map((star) => {
        const filled = star <= Math.round(display);
        if (readOnly) {
          return (
            <svg
              key={star}
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={filled ? "#41a1cf" : "none"}
              stroke="#41a1cf"
              strokeWidth="1.5"
            >
              <path d="M12 2.5l2.9 6.28 6.9.62-5.2 4.66 1.55 6.94L12 17.6l-6.15 3.4 1.55-6.94-5.2-4.66 6.9-.62L12 2.5z" />
            </svg>
          );
        }
        return (
          <button
            key={star}
            type="button"
            role="radio"
            aria-checked={star === value}
            aria-label={`${star} star${star > 1 ? "s" : ""}`}
            onMouseEnter={() => setHovered(star)}
            onMouseLeave={() => setHovered(null)}
            onClick={() => onChange?.(star)}
            className="cursor-pointer"
          >
            <svg
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={filled ? "#41a1cf" : "none"}
              stroke="#41a1cf"
              strokeWidth="1.5"
            >
              <path d="M12 2.5l2.9 6.28 6.9.62-5.2 4.66 1.55 6.94L12 17.6l-6.15 3.4 1.55-6.94-5.2-4.66 6.9-.62L12 2.5z" />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
