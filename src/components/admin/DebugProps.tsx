"use client";

// =========================================================================
// <DebugProps> — drop-in inspector for server-fetched data.
// =========================================================================
//
// Why this component exists (2026-05-12):
//   When debugging server-side API calls in a Next.js server component,
//   you can't put a debugger or watch the response in the browser the way
//   you would on the client. The usual workarounds are:
//     - server-side console.log → goes to the dev-server terminal, easy
//       to miss / lost in noise, gone in deployed environments
//     - returning the raw payload to a temporary <pre> in JSX → quick
//       but you have to wire it up manually every time you switch routes
//     - opening the network tab → fine for client fetches, useless for
//       server fetches that never hit the browser
//
//   This component is the "wire it up manually" path turned into one
//   reusable widget. Pass it ANY props — it will:
//     1. console.log to the BROWSER console on every render (because
//        Next.js serializes the props when handing the tree to the
//        client, what you see here is exactly what made it across the
//        server/client boundary — circular refs / functions / class
//        instances will already have been stripped),
//     2. ALSO render a styled <pre> with pretty-printed JSON so you can
//        eyeball it on the page itself without opening devtools.
//
// Why a client component:
//   - The <pre> view is read by humans in the browser, not the terminal.
//   - We want browser-console logs, not server-terminal logs (devtools
//     stay open across page navigations; the dev-server terminal does
//     not).
//   - A client component receiving server-fetched props sees exactly
//     what the browser sees — which is the question we're usually
//     trying to answer when an API "works but renders nothing".
//
// Typical usage:
//   ```tsx
//   // in any server component page.tsx
//   const data = await someServerSideApi();
//   return (
//     <>
//       <DebugProps label="someServerSideApi result" data={data} />
//       <RealComponents data={data} />
//     </>
//   );
//   ```
//   You can also spread arbitrary props directly:
//   ```tsx
//   <DebugProps label="my page" foo={foo} bar={bar} list={list} />
//   ```
//   Both forms work — every key other than `label` shows up in the log
//   and the rendered output.
//
// Safety:
//   - Internal-only debug tool. NEVER leave a <DebugProps> in a
//     production-shipped tree — it dumps full payloads to the browser
//     console AND renders them on the page, which can leak sensitive
//     data. Grep for <DebugProps before merging.
//   - To make accidental ships louder, the component renders with a
//     bright yellow warning header.
//   - HOST GATE (added 2026-05-12): even if a <DebugProps> instance
//     slips through to production, the component checks the browser's
//     hostname on mount and refuses to do ANYTHING (no console.log,
//     no on-page render) outside localhost / 127.0.0.1 / 0.0.0.0 /
//     *.vercel.app. Same allow-list as /admin/api-tester and
//     /admin/revalidate, applied client-side because that's where this
//     component runs. Defense-in-depth — the grep before merge remains
//     the primary guard.
// =========================================================================

import { useEffect, useState } from "react";

// -------------------------------------------------------------------------
// Host gate — copy of the rule in /admin/api-tester/page.tsx and
// /admin/revalidate/page.tsx. Duplicated by design (see those files
// for the "centralize when there's a third surface" note — DebugProps
// IS that third surface, but the function is 10 lines and the
// behavior is identical, so a util file would carry more meta-overhead
// than the duplication).
//
// We read `window.location.hostname` (not `host`) so the comparison
// is port-agnostic — `localhost:3000` and `localhost:4000` both
// resolve to `hostname === "localhost"`.
// -------------------------------------------------------------------------
function isAllowedHost(hostname: string): boolean {
  const h = hostname.toLowerCase();
  if (h === "localhost" || h === "127.0.0.1" || h === "0.0.0.0") return true;
  if (h.endsWith(".vercel.app")) return true;
  return false;
}

// -------------------------------------------------------------------------
// Props — `label` is the only named prop; everything else is captured
// via the index signature so callers can pass whatever they want.
// -------------------------------------------------------------------------
type DebugPropsType = {
  /**
   * Optional human-readable tag prepended to the console.log output and
   * shown as the header of the rendered block. Useful when you have
   * multiple <DebugProps> instances on the same page so you can tell
   * which is which in the console.
   */
  label?: string;

  /**
   * Controls whether the on-page yellow JSON block is rendered.
   *   - true  (default) → console.log AND show the visual block
   *   - false           → console.log only, render nothing to the DOM
   *
   * Use `visual={false}` when you only need the browser-console output
   * (e.g. you want to keep a debug log probe in place for a release
   * but you don't want a giant yellow box on the page). The component
   * still ships its JS to the client, so this isn't a substitute for
   * removing the import — it's an "invisible probe" mode.
   */
  visual?: boolean;

  /**
   * Catch-all for any other props the caller passes in. We deliberately
   * use `unknown` rather than `any` so consumers don't accidentally lean
   * on this component for typed data flow — it is a debug tool, not a
   * production data conduit.
   */
  [key: string]: unknown;
};

// -------------------------------------------------------------------------
// safeStringify — JSON.stringify with circular-ref handling.
// -------------------------------------------------------------------------
//
// Why we can't just call JSON.stringify(data, null, 2):
//   - Circular references throw. Even though Next.js serializes props
//     across the server/client boundary (so true circular refs from the
//     server are unlikely to reach us), client-side callers may pass
//     objects from local state that DO contain cycles.
//   - BigInt throws too. We coerce to a string with the "n" suffix.
//   - undefined values are silently dropped by JSON.stringify, which is
//     usually fine for debug output but worth being aware of.
function safeStringify(value: unknown): string {
  // Track every object seen during the walk. If we encounter the same
  // reference twice we know it's a cycle and emit a sentinel instead of
  // recursing forever.
  const seen = new WeakSet<object>();

  try {
    return JSON.stringify(
      value,
      // Replacer runs on every key/value pair during serialization.
      // We use it to short-circuit cycles and to coerce BigInt.
      (_key, v) => {
        if (typeof v === "bigint") {
          // BigInt can't be JSON-encoded — render it as a string so the
          // viewer at least sees the value rather than getting a thrown
          // error in the middle of the output.
          return `${v.toString()}n`;
        }
        if (typeof v === "object" && v !== null) {
          if (seen.has(v)) {
            return "[Circular]";
          }
          seen.add(v);
        }
        return v;
      },
      2,
    );
  } catch (err) {
    // Last-resort fallback. If something exotic (e.g. a custom toJSON
    // that throws) blows up despite the replacer, we still want the
    // debug surface to render — just with the error message in place
    // of the payload.
    const msg = err instanceof Error ? err.message : String(err);
    return `[DebugProps: failed to stringify — ${msg}]`;
  }
}

// -------------------------------------------------------------------------
// Component body.
// -------------------------------------------------------------------------
export default function DebugProps({
  label,
  // Default to true so existing usages (which don't pass `visual`) keep
  // their current behavior — yellow block on screen + console log.
  visual = true,
  ...rest
}: DebugPropsType) {
  // -----------------------------------------------------------------------
  // Host gate — determined client-side after mount.
  // -----------------------------------------------------------------------
  // Initial value is `null` (unknown). On the server there is no
  // `window`, so we can't decide at render time; the initial render
  // returns null regardless (see the early returns below) and the
  // effect resolves the host once the component mounts in the browser.
  //
  // Three states:
  //   - null  → pre-mount; render nothing, don't log (we don't know
  //             yet whether we're allowed).
  //   - true  → allowed host; render + log normally.
  //   - false → disallowed host (production); component is a no-op
  //             from this point on.
  const [allowed, setAllowed] = useState<boolean | null>(null);

  useEffect(() => {
    setAllowed(isAllowedHost(window.location.hostname));
  }, []);

  // -----------------------------------------------------------------------
  // Console log on every render — gated on `allowed`.
  // -----------------------------------------------------------------------
  // We deliberately do NOT memoize / depend-array this — for a debug
  // tool, "log every render" is the expected behavior. The dep array
  // is intentionally omitted so the log fires on every commit.
  //
  // We log the rest object directly (not the stringified form) because
  // browser devtools render live object inspectors that let you click
  // through nested properties, which is much more useful than a flat
  // JSON string.
  //
  // The log fires regardless of the `visual` flag — `visual=false` is
  // a "console-only" mode where we want the inspection signal but no
  // on-page chrome. It does NOT fire until the host gate resolves to
  // `true`, so production browsers stay silent.
  useEffect(() => {
    if (allowed !== true) return;
    const tag = label ? `[DebugProps: ${label}]` : "[DebugProps]";
    console.log(tag, rest);
  });

  // -----------------------------------------------------------------------
  // Host-gate short-circuit.
  // -----------------------------------------------------------------------
  // If we're not yet sure we're on an allowed host (initial render or
  // a disallowed prod hostname), render nothing. This also covers SSR,
  // where `allowed` is `null` and there's no window to check.
  if (allowed !== true) return null;

  // -----------------------------------------------------------------------
  // Invisible-probe mode.
  // -----------------------------------------------------------------------
  // Caller passed `visual={false}` — they only want the console log,
  // not the yellow on-screen block. Return null AFTER the effects are
  // registered above so the log still fires every render (gated on
  // `allowed === true`).
  if (!visual) return null;

  // -----------------------------------------------------------------------
  // Pretty-printed JSON for the on-page view.
  // -----------------------------------------------------------------------
  // Only computed when we're actually going to render — skipped in
  // visual=false mode so big payloads don't pay the stringify cost.
  const pretty = safeStringify(rest);

  // -----------------------------------------------------------------------
  // Render.
  // -----------------------------------------------------------------------
  // Styling intent:
  //   - Bright yellow header band so it's impossible to miss if you
  //     accidentally leave this in a real page (defense against
  //     shipping debug widgets to prod).
  //   - Dark code-style body with monospace font for readability.
  //   - max-h + overflow-auto so a huge payload doesn't push the rest
  //     of the page off-screen.
  // -----------------------------------------------------------------------
  return (
    <div className="my-4 rounded-lg border-2 border-yellow-400 overflow-hidden shadow-sm">
      {/* Header band — bright yellow so the widget is obvious on any
          page background. Includes the label if one was provided. */}
      <div className="bg-yellow-300 px-4 py-2 flex items-center justify-between">
        <span className="font-mono text-sm font-semibold text-yellow-900">
          DEBUG{label ? ` — ${label}` : ""}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wide text-yellow-900/70">
          remove before shipping
        </span>
      </div>

      {/* Body — monospace JSON dump. The whitespace-pre + overflow-auto
          combo preserves indentation while still allowing horizontal
          scroll for long lines. */}
      <pre className="bg-gray-900 text-green-200 text-xs leading-relaxed font-mono p-4 m-0 max-h-[60vh] overflow-auto whitespace-pre">
        {pretty}
      </pre>
    </div>
  );
}
