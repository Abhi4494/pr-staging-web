/**
 * Wrapper every new-design PCR product page renders inside: the `.pcr6` scope div + the design's CSS + the icon sprite.
 * `.pcr6` wraps ONLY the page content (the site header/footer come from PublicChrome in the (site) layout and are outside it).
 *
 * CSS (2026-12-18): `pcr6.css` now lives next to the components (src/components/pcr6/) and is loaded with a normal import, so Next bundles it.
 * KNOWN TRADE-OFF: a normal import puts the stylesheet (~110KB raw) into /production-cost-report-store/[slug]'s CSS, so OLD-design pages download it too
 * (the same leak measured on RC; see Rc6DShell variant 70a219fb). Fallback if CWV regress: move the file back to public/pcr6.css and
 * render <link rel="stylesheet" href={`/pcr6.css?v=${mtime}`} precedence="pcr6" /> here (previous version of this file, see git history).
 */
import "@/components/pcr6/pcr6.css";
import Pcr6Icons from "@/components/pcr6/Pcr6Icons";

export default function Pcr6Shell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="pcr6">
      <Pcr6Icons />
      {children}
    </div>
  );
}

/*
 * NOTES (2026-12-18): server component. Renders the `.pcr6` wrapper div that every CSS rule is scoped under, plus the SVG icon sprite
 * (Pcr6Icons) that all `<use href="#i-...">` references resolve against. The stylesheet arrives through the import at the top.
 */

/*
 * NOTE 1 (2026-12-22, PCR v6): copy of Mcr6Shell with the scope class renamed `.pcr6`. Same CSS-import trade-off: pcr6.css is bundled into
 * /production-cost-report-store/[slug]'s CSS, so OLD-design pages download it too; fallback = move it to public/pcr6.css + <link> as described above.
 */
