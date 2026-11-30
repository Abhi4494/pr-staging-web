/**
 * Inline SVG icon set for /dpw — small line icons matching the Figma marks
 * (compass, target, person, bars, crosshair, trendline, drop, wave, phone,
 * mail, globe, check, arrows). Inline SVG keeps the page image-free (no
 * network fetch → zero LCP/CLS cost) and lets color flow via currentColor.
 */

// Shared props: every icon accepts an optional className for sizing/color.
type IconProps = { className?: string };

// Base stroke attributes reused across all line icons.
const stroke = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
};

/** Compass — Category Compass / Sourcing Compass cards. */
export function CompassIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      {/* needle */}
      <path d="M15.5 8.5 13.4 13.4 8.5 15.5 10.6 10.6z" />
    </svg>
  );
}

/** Four-point target/star — Commodity Compass card. */
export function TargetIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}

/** Person + check — Supplier Compass card. */
export function SupplierIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <circle cx="10" cy="8" r="3.5" />
      <path d="M4 20c0-3.3 2.7-6 6-6 1.2 0 2.3.35 3.2.95" />
      <path d="m15 18 2 2 4-4" />
    </svg>
  );
}

/** Bar chart — Data Analytics & Automation card. */
export function ChartIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M6 20V12M12 20V6M18 20v-5" />
    </svg>
  );
}

/** Crosshair — Digital Should Cost Models card. */
export function CrosshairIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <circle cx="12" cy="12" r="6" />
      <path d="M12 2v4M12 18v4M2 12h4M18 12h4" />
    </svg>
  );
}

/** Trendline — Commodity Price Database card. */
export function TrendIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="m3 16 5-6 4 3 6-8" />
      <path d="M18 5h3v3" />
    </svg>
  );
}

/** Water drop — Sustainability Compass card. */
export function DropIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M12 3s6 6.3 6 11a6 6 0 0 1-12 0c0-4.7 6-11 6-11Z" />
    </svg>
  );
}

/** Sine wave — Inflation Forecasting card. */
export function WaveIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M3 12c2.5-6 4.5-6 7 0s4.5 6 7 0" />
    </svg>
  );
}

/** Phone handset — contact rows. */
export function PhoneIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
    </svg>
  );
}

/** Envelope — contact rows. */
export function MailIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}

/** Globe — website row. */
export function GlobeIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <circle cx="12" cy="12" r="9" />
      <path d="M3 12h18M12 3a13.5 13.5 0 0 1 0 18M12 3a13.5 13.5 0 0 0 0 18" />
    </svg>
  );
}

/** Checkmark — platform card bullets. */
export function CheckIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="m5 13 4 4L19 7" />
    </svg>
  );
}

/** Right arrow — CTAs / pills. */
export function ArrowRightIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

/** External-link arrow (↗) — hero outbound link bars. */
export function ExternalArrowIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M7 17 17 7M9 7h8v8" />
    </svg>
  );
}

/** Down arrow — "The Result" divider. */
export function ArrowDownIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

/** Close (×) — contact modal. */
export function CloseIcon({ className }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" className={className} {...stroke} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}
