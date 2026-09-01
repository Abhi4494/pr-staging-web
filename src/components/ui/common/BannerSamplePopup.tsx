"use client";

// ─────────────────────────────────────────────────────────────────────────────
// BannerSamplePopup — 2026-08-25
//
// Turns the "request a sample" CTA that lives INSIDE an RD-page banner into a
// popup trigger instead of a page navigation, without prop-drilling a handler
// through server components.
//
// WHY A CONTEXT (and not just an `onClick` prop):
//   Two of the three banners build their CTA inside a SERVER component:
//     • MCR      — reports/[slug]/layout.tsx builds `bannerData.rightSection`
//                  (the desktop CTA) as JSX and hands it to the client
//                  container as a prop.
//     • PCR rep. — cost-analysis/[slug]/layout.tsx renders <Banner/> directly.
//   A function can't cross the server→client boundary, so the CTA can't be
//   given an `onClick` from where it is created. A context solves it because
//   context is resolved WHERE AN ELEMENT IS RENDERED, not where it was created:
//   both CTAs end up rendered inside the provider's subtree, so they can reach
//   the opener through this hook.
//
// SCOPE (user spec 2026-08-25): ONLY the in-banner CTAs change. Every OTHER
// link to a request-sample page — the nav tabs, ExtLinks, AdditionalLinks, the
// PCR card lists — is untouched and still navigates.
//
// GRACEFUL DEGRADATION, BY DESIGN:
//   • No provider above it → <BannerSampleTrigger/> renders the ORIGINAL
//     <Link href>, so any existing/future caller outside a provider keeps the
//     old navigation behaviour with no code change.
//   • It stays an <a href> even when the popup is wired, so the request-sample
//     URL remains a real, crawlable internal link (SEO — the banner CTA's
//     anchor text is deliberately descriptive) and modifier-clicks
//     (ctrl/cmd/shift/middle) still open the page in a new tab. Only a plain
//     left click is intercepted.
// ─────────────────────────────────────────────────────────────────────────────

import React from "react";
import Btn from "./Btn";
import PopupModalV2 from "./popups/v2/PopupModalV2";
// 2026-08-25 — swapped from `downloadFreeSampleConfig` to the banner variant so
// the popup keeps the request-sample PAGE's Freshworks identity (form id +
// cf_query_type). User spec: "all freshworks inputs will be same, no changes".
// OLD (preserved per repo rule "never delete old code"):
//   import { downloadFreeSampleConfig } from "./popups/v2/configs";
import { requestSampleConfigV2 } from "./popups/v2/configs";

// ── Context ──────────────────────────────────────────────────────────────────
// `null` is a MEANINGFUL default: "no popup is wired on this page, behave like
// a plain link". See the degradation note above.
type BannerSamplePopupValue = {
  /** Opens the shared PopupFormV2 modal owned by the provider. */
  open: () => void;
};

const BannerSamplePopupContext =
  React.createContext<BannerSamplePopupValue | null>(null);

/**
 * Returns the opener when a provider is mounted above, else `null`.
 * Deliberately NOT throwing on a missing provider (unlike the page-level
 * contexts in this repo) — absence is the documented "just link" path.
 */
export function useBannerSamplePopup(): BannerSamplePopupValue | null {
  return React.useContext(BannerSamplePopupContext);
}

// ── Provider ─────────────────────────────────────────────────────────────────
type ProviderProps = {
  children: React.ReactNode;
  /**
   * Report / product NAME on its own — becomes the bold line in the popup
   * header (see PopupFormV2Config.title).
   */
  productName: string;
  /**
   * Trailing words appended to the name, so the popup heading matches the
   * page's own H1 (e.g. the PCR API's `HeadingForProductionCost`). Omit for a
   * bare name.
   */
  titleSuffix?: string;
  /** Alias into APIFORMENDPOINTS — "requestmrr" | "pcrreport" | "pcrproduct". */
  apiEndPoint: string;
  /** PCR-product leads key off ProductId; MCR / PCR-report leads off ReportId. */
  ProductId?: string;
  ReportId?: string;
  /**
   * Written to the hidden Freshworks `cf_resource_category` field and used to
   * build the form id. Must match what the equivalent request-sample PAGE
   * sends, or the same lead lands in the CRM under a different category:
   *   MCR "Manufacturing Report" · PCR report "PCR Report" · PCR product "Product"
   */
  resourceCategory?: string;
  /**
   * 2026-08-25 — hidden Freshworks `cf_report_name`. Defaults to `productName`
   * because on two of the three banners they ARE the same string; the PCR
   * report page is the exception (its form sends `reportDetail.name` while the
   * banner heading shows `shortName`), so it passes this explicitly.
   */
  resourceName?: string;
  /**
   * 2026-08-25 — the request-sample PAGE's own `additionalData.formId`
   * (PopupFormV2 appends "-v2", exactly like FormV2 does) and its full
   * `additionalData.queryType`. Passed straight through so a lead raised from
   * this popup is indistinguishable in Freshworks from one raised on that page
   * — user spec: "all freshworks inputs will be same, no changes".
   *   MCR         "mcr-report-request-sample-form" / "Request Sample - Manufacturing Report"
   *   PCR report  "pcr-report-request-sample-form" / "Request Sample - Production Cost Report"
   *   PCR product "pcr-product-request-sample-form" / "Request Sample - Product"
   */
  formId: string;
  queryType: string;
};

/**
 * Owns the modal + its open state and publishes the opener on context.
 * Wrap it around the banner (server children are fine — see the context note
 * at the top of this file).
 */
export function BannerSamplePopupProvider({
  children,
  productName,
  titleSuffix,
  apiEndPoint,
  ProductId,
  ReportId,
  resourceCategory,
  resourceName,
  formId,
  queryType,
}: ProviderProps) {
  const [isOpen, setIsOpen] = React.useState(false);

  // Stable identity so the whole banner subtree doesn't re-render on every
  // parent render just because the context object was rebuilt.
  const value = React.useMemo<BannerSamplePopupValue>(
    () => ({ open: () => setIsOpen(true) }),
    [],
  );

  const handleClose = React.useCallback(() => setIsOpen(false), []);

  // The config is built HERE, from plain strings, rather than being passed in
  // as an object — the two PCR/MCR callers are server components, and keeping
  // the boundary props primitive avoids shipping a JSX-bearing config object
  // through the RSC payload.
  // OLD (preserved per repo rule "never delete old code") — derived the CRM
  // values from the shared preset, which re-labelled the lead as
  // "Download Free Sample - <category>":
  //   () => downloadFreeSampleConfig(productName, titleSuffix),
  const config = React.useMemo(
    () => requestSampleConfigV2(productName, titleSuffix, { formId, queryType }),
    [productName, titleSuffix, formId, queryType],
  );

  return (
    <BannerSamplePopupContext.Provider value={value}>
      {children}
      {/* Same shell + same API contract the resource-center "Download Free
          Sample" CTA already uses (PriceCarousel → PopupModalV2), so no new
          submit path is introduced: only the endpoint alias and the id field
          differ per page family. */}
      <PopupModalV2
        isOpen={isOpen}
        onClose={handleClose}
        config={config}
        apiEndPoint={apiEndPoint}
        ProductId={ProductId}
        ReportId={ReportId}
        // cf_report_name. Defaults to the heading name — see `resourceName` on
        // ProviderProps for why the PCR report banner overrides it.
        resourceName={resourceName || productName}
        resourceCategory={resourceCategory}
      />
    </BannerSamplePopupContext.Provider>
  );
}

// ── Trigger ──────────────────────────────────────────────────────────────────
type TriggerProps = {
  /** Request-sample URL. Kept as the real href — see the SEO note up top. */
  href: string;
  className?: string;
  children: React.ReactNode;
  /** Forwarded to the anchor (BannerCta passes nothing; the PCR pill neither). */
  "aria-label"?: string;
};

/**
 * Drop-in replacement for the `<Link>` that used to wrap an in-banner CTA.
 * Opens the provider's popup on a plain left click; otherwise behaves exactly
 * like the link it replaced.
 */
export function BannerSampleTrigger({
  href,
  className,
  children,
  "aria-label": ariaLabel,
}: TriggerProps) {
  const popup = useBannerSamplePopup();

  // No provider → the ORIGINAL behaviour, byte-for-byte.
  if (!popup) {
    return (
      <Btn href={href} className={className} aria-label={ariaLabel}>
        {children}
      </Btn>
    );
  }

  return (
    <Btn
      href={href}
      className={className}
      aria-label={ariaLabel}
      // Announce that this control opens a dialog rather than moving the user.
      aria-haspopup="dialog"
      // Tells NavigationProgressBar this click never navigates (see the
      // BUGFIX note in NavigationProgressBar.tsx) — otherwise the global
      // route-transition bar fires for a click that only opens this popup.
      data-skip-progress-bar
      onClick={(event) => {
        // Let the browser do its normal thing for "open in a new tab/window"
        // gestures — ctrl/cmd/shift/alt-click and middle-click (button 1 fires
        // as an auxclick, so only the modifier check is needed here).
        if (
          event.metaKey ||
          event.ctrlKey ||
          event.shiftKey ||
          event.altKey ||
          event.button !== 0
        ) {
          return;
        }
        event.preventDefault();
        popup.open();
      }}
    >
      {children}
    </Btn>
  );
}

export default BannerSamplePopupProvider;
