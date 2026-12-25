import type { SVGProps } from 'react';

export type IconProps = SVGProps<SVGSVGElement>;

export function IconHeart(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M12 20s-7.2-4.6-9.9-9.1C.5 7.6 1.8 4 5.3 3.1c2.1-.5 4.1.4 5.2 2.1a5.9 5.9 0 0 1 1.5-1.5c1.6-1.1 3.6-1.3 5.2-.6 3 1.3 3.9 5 1.7 8.9C18.2 15.4 12 20 12 20Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** Filled heart — the small ornament between section dividers. */
export function IconHeartSolid(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" {...props}>
      <path d="M12 21s-6.7-4.3-9.2-8.5C.6 9 2 5.5 5.3 4.7c2-.5 3.9.4 4.9 2 .3.4.5.9.8 1.4.3-.5.5-1 .8-1.4 1-1.6 2.9-2.5 4.9-2C20 5.5 21.4 9 21.2 12.5 18.7 16.7 12 21 12 21Z" />
    </svg>
  );
}

export function IconCamera(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2.5" y="6.5" width="19" height="13" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="13" r="3.4" stroke="currentColor" strokeWidth="1.4" />
      <path d="M8 6.5 9.4 4h5.2l1.4 2.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconPin(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 22s7-6.5 7-12.5A7 7 0 0 0 5 9.5C5 15.5 12 22 12 22Z" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="12" cy="9.5" r="2.4" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  );
}

export function IconArrow(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M5 12h14M13 6l6 6-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconArrowLeft(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M19 12H5M11 6l-6 6 6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconCopy(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="8" y="8" width="12" height="13" rx="2" stroke="currentColor" strokeWidth="1.6" />
      <path d="M16 8V5a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v11a2 2 0 0 0 2 2h2" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconCheck(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="m5 12.5 4.5 4.5L19 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconSearch(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.6" />
      <path d="m16 16 4.5 4.5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function IconGlass(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M6 3h12l-1.4 8.4a4.6 4.6 0 0 1-9.2 0L6 3Z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 15.5V21M8.5 21h7" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Sealed note — "sending our regrets", for the declining option. */
export function IconEnvelope(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <rect x="2.5" y="5" width="19" height="14" rx="2" stroke="currentColor" strokeWidth="1.4" />
      <path
        d="m3.5 6.5 7.4 5.6a2 2 0 0 0 2.2 0l7.4-5.6"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Crossed-out circle — marks the "none of us are drinking" option. */
export function IconNone(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="8.6" stroke="currentColor" strokeWidth="1.5" />
      <path d="M6 18 18 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

/** Tumbler with a straw — the soft-drink counterpart to IconGlass. */
export function IconCup(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path
        d="M6.5 7h11l-1.1 12.3a2 2 0 0 1-2 1.7H9.6a2 2 0 0 1-2-1.7L6.5 7Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M7 11h10" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M13.5 7 15 2.8" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

/** Two interlocking rings — the ceremony. */
export function IconRings(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="9" cy="15" r="6" stroke="currentColor" strokeWidth="1.4" />
      <circle cx="15.5" cy="12" r="6" stroke="currentColor" strokeWidth="1.4" />
      <path d="M13 4.2 15.5 2l2.5 2.2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** Tiered cake with a candle — the cake cutting. */
export function IconCake(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M4 20.5h16" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M5 20.5v-5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v5" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M8 13.5v-2.2a1.6 1.6 0 0 1 1.6-1.6h4.8a1.6 1.6 0 0 1 1.6 1.6v2.2" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
      <path d="M12 9.7V6.4" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
      <path d="M12 5.6a1.1 1.1 0 0 1-.9-1.7c.3-.5.9-1.4.9-1.4s.6.9.9 1.4a1.1 1.1 0 0 1-.9 1.7Z" fill="currentColor" />
    </svg>
  );
}

/** Scattered sparkles — the send-off. */
export function IconSparkles(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M12 3.2c.7 3.4 1.7 4.4 5.1 5.1-3.4.7-4.4 1.7-5.1 5.1-.7-3.4-1.7-4.4-5.1-5.1 3.4-.7 4.4-1.7 5.1-5.1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M18 14.2c.4 1.9.9 2.4 2.8 2.8-1.9.4-2.4.9-2.8 2.8-.4-1.9-.9-2.4-2.8-2.8 1.9-.4 2.4-.9 2.8-2.8Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M6.4 15c.3 1.4.7 1.8 2.1 2.1-1.4.3-1.8.7-2.1 2.1-.3-1.4-.7-1.8-2.1-2.1 1.4-.3 1.8-.7 2.1-2.1Z" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
    </svg>
  );
}

export function IconClock(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.4" />
      <path d="M12 7v5l3.5 2" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function IconMusic(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M9 18V5l11-2v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

export function IconMusicOff(props: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" {...props}>
      <path d="M9 18V5l11-2v13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="6" cy="18" r="3" stroke="currentColor" strokeWidth="1.5" />
      <circle cx="17" cy="16" r="3" stroke="currentColor" strokeWidth="1.5" />
      <path d="M3 3l18 18" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

