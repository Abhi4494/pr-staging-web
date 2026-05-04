/**
 * Inner layout for /napes-2026-procurement-resource-claight.
 *
 * After the route-group migration this layout is essentially a pass-through:
 * the parent (napes) layout already provides a bare <main>{children}</main>,
 * (site) provides <head>/<body>/analytics/widgets, and root provides <html>.
 * So the napes page renders inside (site) → (napes) → here.
 *
 * Pre-migration this layout used inline <style> to display:none the root
 * #root-header / #root-footer and zero out main spacing — those wrappers
 * lived in the OLD root layout and applied site-wide. With (napes) now a
 * sibling of (public), the public chrome is never rendered for this URL,
 * so the override is a no-op. Kept (commented) for historical reference
 * and as documentation of why the hack used to exist.
 */
export default function GetInTouchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* OLD: pre-route-groups workaround — hid the root header/footer/main
          gap that the old root layout forced on every page. (napes) now
          skips (public) entirely so none of these targets render here.
          Kept for context; safe to delete in a follow-up cleanup.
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
