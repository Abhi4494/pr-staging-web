/**
 * Inner layout for /dpw-2026-procurement-resource-claight.
 *
 * COPY of src/app/(site)/(napes)/napes-2026-procurement-resource-claight/layout.tsx
 * (2026-08-19), re-homed under the (dpw) route group. Every "napes" reference
 * in this tree was rewritten to "dpw"; nothing here is shared with the napes
 * route any more, so the two surfaces can now diverge freely.
 *
 * Like its napes original this is essentially a pass-through: the parent (dpw)
 * layout already provides <main>{children}</main>, (site) provides
 * <head>/<body>/analytics/widgets, and root provides <html>. So this page
 * renders inside (site) → (dpw) → here, with NO PR_Header / PR_Footer.
 *
 * Note on the parent: (dpw)/layout.tsx also loads the Poppins next/font and
 * imports dpw/_components/dpw.css. Neither is used by this page (it keeps the
 * napes design's Lora/Inter type), and both are inert here — dpw.css defines a
 * single .font-poppins class that this tree never applies. Called out so the
 * extra font request on this route is a known, deliberate cost of living in
 * the (dpw) group rather than a bug.
 *
 * The napes original carried a commented-out pre-route-groups <style> hack
 * that display:none'd #root-header / #root-footer. It was already a no-op
 * there and is a no-op here for the same reason ((dpw) is a sibling of
 * (public), so public chrome never renders on this URL). Kept below for
 * historical reference per the never-delete-old-code rule.
 */
export default function DpwLandingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* OLD: pre-route-groups workaround inherited from the napes original —
          hid the root header/footer/main gap that the old root layout forced
          on every page. (dpw) skips (public) entirely so none of these
          targets render here. Kept for context.
      <style>{`
        #root-header { display: none !important; }
        #root-footer { display: none !important; }
        main { gap: 0 !important; }
        main > * + * { margin-top: 0 !important; }
      `}</style>
      */}
      {children}
    </>
  );
}
