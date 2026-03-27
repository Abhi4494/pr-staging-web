/**
 * Layout for /napes-2026-procurement-resource-claight — hides root PR_Header and PR_Footer
 * and removes the main spacing since this page has its own layout.
 *
 * Uses inline <style> to hide the root header/footer wrappers and
 * reset the main element's spacing. This avoids needing to restructure
 * the entire app into route groups.
 */
export default function GetInTouchLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      {/* Hide root header, footer, and reset main spacing for this page */}
      <style>{`
        #root-header { display: none !important; }
        #root-footer { display: none !important; }
        main { gap: 0 !important; }
        main > * + * { margin-top: 0 !important; }
      `}</style>
      {children}
    </>
  );
}
