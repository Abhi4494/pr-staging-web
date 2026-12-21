/**
 * Wrapper every new-design MCR report page renders inside: the `.mcr6` scope div + the design's CSS + the icon sprite.
 * `.mcr6` wraps ONLY the page content (the site header/footer come from PublicChrome in the (site) layout and are outside it).
 *
 * CSS (2026-12-18): `mcr6.css` now lives next to the components (src/components/mcr6/) and is loaded with a normal import, so Next bundles it.
 * KNOWN TRADE-OFF: a normal import puts the stylesheet (~110KB raw) into /reports/[slug]'s CSS, so OLD-design pages download it too
 * (the same leak measured on RC; see Rc6DShell variant 70a219fb). Fallback if CWV regress: move the file back to public/mcr6.css and
 * render <link rel="stylesheet" href={`/mcr6.css?v=${mtime}`} precedence="mcr6" /> here (previous version of this file, see git history).
 */
import "@/components/mcr6/mcr6.css";
import Mcr6Icons from "@/components/mcr6/Mcr6Icons";

export default function Mcr6Shell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="mcr6">
      <Mcr6Icons />
      {children}
    </div>
  );
}

/*
 * NOTES (2026-12-18): server component. Renders the `.mcr6` wrapper div that every CSS rule is scoped under, plus the SVG icon sprite
 * (Mcr6Icons) that all `<use href="#i-...">` references resolve against. The stylesheet arrives through the import at the top.
 */
