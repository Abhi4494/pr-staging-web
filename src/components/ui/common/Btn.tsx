import type {
  AnchorHTMLAttributes,
  ButtonHTMLAttributes,
  CSSProperties,
  Ref,
} from "react";
import Link, { type LinkProps } from "next/link";

/**
 * 2026-09-01 — Shared press-feedback wrapper, rolled out page-by-page
 * (homepage done via raw `active:scale-[0.97] transition-transform
 * duration-100` classes; RD pages are being migrated to THIS component,
 * starting with MCR/`reports/[slug]`). Goal (user spec): one place to
 * change the click "press" feedback for every button/link in the app,
 * instead of that Tailwind combo copy-pasted with a slightly different
 * scale value at ~180 call sites.
 *
 * Not the same thing as the existing `common/Button.tsx` — that one forces
 * content into fixed `label`/`Icon` slots and has exactly one caller
 * (`defaults/NoSearchResults.tsx`). `Btn` takes arbitrary `children` and
 * spreads every other prop straight onto the rendered element, so it can
 * wrap the wide variety of existing button/link markup (pills, ghost nav
 * rows, icon-only carousel arrows, accordion toggles, "Buy Now" cards)
 * without forcing a new visual API — only the press mechanism is shared.
 *
 * Picks the rendered tag from props, same convention `LinkPendingIndicator`
 * documented and the rest of the codebase already follows by hand:
 *   - `href` present, no `external` → `next/link` (internal nav/transition)
 *   - `href` present + `external` → plain `<a>` (external, or a same-origin
 *     link that must force a hard navigation)
 *   - no `href` → `<button>` (default `type="button"` — accordion toggles,
 *     carousel arrows, tab switches, popup triggers; pass `type="submit"`
 *     for form submit buttons)
 *
 * The actual press effect (`.press-fx` / `.press-fx-dim`) lives in
 * globals.css — see the comment there for why the scale amount is a CSS
 * custom property rather than hardcoded here.
 */
type SharedProps = {
  children?: React.ReactNode;
  className?: string;
  /** Per-instance press intensity; omit to use the CSS default (0.97). */
  pressScale?: number;
  /** Adds the extra opacity dip ghost/dropdown rows used alongside scale. */
  dim?: boolean;
  /**
   * React 19 lets function components take `ref` as a plain prop (no
   * `forwardRef` needed — same convention already used elsewhere in this
   * codebase, e.g. `OrderReport`'s `ref` prop). Typed loosely across both
   * possible DOM nodes since the actual element depends on which variant
   * renders; callers narrow via the variant they pass (a `href`-less Btn
   * only ever mounts a `<button>`, etc.).
   */
  ref?: Ref<HTMLAnchorElement | HTMLButtonElement | null>;
};

type AsLink = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href" | keyof LinkProps> &
  Omit<LinkProps, "href"> & {
    href: LinkProps["href"];
    external?: false;
  };

type AsAnchor = SharedProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "href"> & {
    href: string;
    external: true;
  };

type AsButton = SharedProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "type"> & {
    href?: undefined;
    external?: undefined;
    type?: ButtonHTMLAttributes<HTMLButtonElement>["type"];
  };

export type BtnProps = AsLink | AsAnchor | AsButton;

function pressClassName(className: string | undefined, dim: boolean | undefined) {
  return [className, "press-fx", dim ? "press-fx-dim" : ""]
    .filter(Boolean)
    .join(" ");
}

export default function Btn(props: BtnProps) {
  const { children, className, pressScale, dim, ref, ...rest } = props;
  // Merged, not overwritten: a caller's own `style` (e.g. a dynamic gradient
  // background) must survive alongside the pressScale custom property —
  // spreading `...rest` after a bare `style={style}` would otherwise let the
  // caller's `style` clobber it outright.
  const pressStyle: CSSProperties | undefined =
    pressScale !== undefined
      ? ({ "--press-scale": pressScale } as CSSProperties)
      : undefined;
  const mergedClassName = pressClassName(className, dim);

  if ("href" in rest && rest.href !== undefined) {
    if (props.external) {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars -- stripped so it isn't spread onto the DOM node
      const { external: _external, style, ...anchorRest } =
        rest as Omit<AsAnchor, keyof SharedProps>;
      return (
        <a
          ref={ref as Ref<HTMLAnchorElement>}
          className={mergedClassName}
          style={{ ...pressStyle, ...style }}
          {...anchorRest}
        >
          {children}
        </a>
      );
    }

    // eslint-disable-next-line @typescript-eslint/no-unused-vars -- stripped so it isn't spread onto the DOM node
    const { external: _external, style, ...linkRest } =
      rest as Omit<AsLink, keyof SharedProps>;
    return (
      <Link
        ref={ref as Ref<HTMLAnchorElement>}
        className={mergedClassName}
        style={{ ...pressStyle, ...style }}
        {...linkRest}
      >
        {children}
      </Link>
    );
  }

  const { type = "button", style, ...buttonRest } =
    rest as Omit<AsButton, keyof SharedProps>;
  return (
    <button
      ref={ref as Ref<HTMLButtonElement>}
      type={type}
      className={mergedClassName}
      style={{ ...pressStyle, ...style }}
      {...buttonRest}
    >
      {children}
    </button>
  );
}
