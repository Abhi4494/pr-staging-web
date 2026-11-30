// Ambient module declaration for the intl-tel-input stylesheet.
//
// WHY (2026-06-30, perf/lcp-lab-experiments — JS bundle action #1):
//   useCountryData.ts / usePhoneInput.ts now load the phone picker ON DEMAND via
//   a dynamic `import("intl-tel-input/build/css/intlTelInput.css")` (so the CSS
//   is code-split out of the initial bundle alongside the JS). Under
//   `moduleResolution: "bundler"` TypeScript fully resolves a dynamic import()
//   EXPRESSION and errors TS2307 on the `.css` specifier — unlike a bare static
//   side-effect import (`import "...css"`), which TS exempts. Next/webpack still
//   performs the real CSS extraction at build time; this declaration only
//   satisfies the type-resolver.
//
//   Scoped to this EXACT path (not a `*.css` wildcard) so it cannot shadow
//   `*.module.css` typing or any other stylesheet import elsewhere in the app.
declare module "intl-tel-input/build/css/intlTelInput.css";
