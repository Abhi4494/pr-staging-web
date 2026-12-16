/**
 * Wrapper every v6 (dynamic) page renders inside: the `.rc6d` scope div + client interactions + the design's CSS.
 * Extracted 2026-11-27 from (rc-redesign-dynamic)/layout.tsx so BOTH the /resource-center/v6/[slug] preview (via that layout)
 * and the live /resource-center/[slug] dispatcher use the exact same shell. See dummy/docs/RC_DESIGN_SWITCH.md.
 * `.rc6d` wraps ONLY page content — its resets must not reach the site header/footer.
 *
 * CSS: normal import (variant B, 2026-11-27). Known cost: Next bundles it into /resource-center/[slug]'s stylesheet, so OLD-design pages
 * also download it (~92KB raw / ~15KB brotli). Measured as small (see dummy/docs/RC_DESIGN_SWITCH_FINDINGS_2026-11-27.md).
 * FALLBACK if Core Web Vitals regress after go-live: variant A = commit 70a219fb (css in public/rc6d.css + React 19
 * `<link rel="stylesheet" precedence>` rendered only by this component) — `git revert` the "normal import" commit.
 */
import Rc6DInteractions from "@/components/rc6/dynamic/Rc6DInteractions";
import "@/components/rc6/dynamic/rc6d.css";

export default function Rc6DShell({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <div className="rc6d">
      {children}
      <Rc6DInteractions />
    </div>
  );
}
