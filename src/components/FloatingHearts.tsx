import { useMemo } from 'react';
import type { CSSProperties } from 'react';

/** Lets us pass CSS custom properties in a `style` object, type-safely. */
type HeartStyle = CSSProperties & Record<`--${string}`, string>;

interface Heart {
  id: number;
  style: HeartStyle;
}

export interface FloatingHeartsProps {
  /** How many hearts drift at once. Keep it low — this is a garnish. */
  count?: number;
  /** Extra class for positioning/tuning (e.g. `hearts--global`). */
  className?: string;
}

const random = (min: number, max: number): number => min + Math.random() * (max - min);

export default function FloatingHearts({ count = 14, className = '' }: FloatingHeartsProps) {
  // Randomised once per mount so every visit drifts a little differently,
  // but stable across re-renders (the countdown re-renders every second).
  const hearts = useMemo<Heart[]>(
    () =>
      Array.from({ length: count }, (_, id) => ({
        id,
        style: {
          '--left': `${random(0, 100).toFixed(2)}%`,
          '--size': `${random(14, 26).toFixed(1)}px`,
          '--drift': `${random(-45, 45).toFixed(1)}px`,
          '--delay': `${random(0, 14).toFixed(2)}s`,
          '--duration': `${random(12, 22).toFixed(2)}s`,
          // Kept low — these drift over the text, so they must never
          // compete with it.
          '--peak-opacity': random(0.1, 0.28).toFixed(2),
          '--spin': `${random(-30, 30).toFixed(1)}deg`,
        },
      })),
    [count]
  );

  return (
    <div className={`hearts ${className}`} aria-hidden="true">
      {hearts.map((heart) => (
        <span className="heart" key={heart.id} style={heart.style}>
          <svg viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 21s-6.7-4.3-9.2-8.5C.6 9 2 5.5 5.3 4.7c2-.5 3.9.4 4.9 2 .3.4.5.9.8 1.4.3-.5.5-1 .8-1.4 1-1.6 2.9-2.5 4.9-2C20 5.5 21.4 9 21.2 12.5 18.7 16.7 12 21 12 21Z" />
          </svg>
        </span>
      ))}
    </div>
  );
}
