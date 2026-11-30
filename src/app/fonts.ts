/**
 * Shared next/font instances.
 *
 * WHY THIS FILE EXISTS (2026-08-26 — root-layout split)
 * ----------------------------------------------------
 * Before the split there was exactly ONE root layout (src/app/layout.tsx) and
 * it owned the `Inter(...)` / `Lora(...)` calls. The split gives each top-level
 * route group its OWN root layout (see the note in each of them), and every one
 * of those has to put the font CSS variables on its own <html> element — so the
 * loader calls had to move somewhere they can all import from.
 *
 * next/font requires the loader to be called at MODULE scope with a literal
 * options object, which is exactly what this file does. Importing the SAME
 * module from several layouts produces ONE font instance / one set of
 * `/_next/static/media/*.woff2` files with unchanged content hashes — so the
 * hardcoded preload hrefs in SiteShell.tsx keep pointing at the right files.
 * (Calling `Inter({...})` separately in each layout would ALSO dedupe to the
 * same files, but this keeps the weights/subsets in one place so they can't
 * drift apart between the EN and localized trees.)
 */
import { Inter, Lora } from "next/font/google";

// Inter — body font. The variable is attached to <html> by each root layout so
// every descendant resolves var(--font-inter) without needing it on <body>.
export const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700", "800"],
});

// Lora — heading font.
export const lora = Lora({
  subsets: ["latin"],
  variable: "--font-lora",
  display: "swap",
  preload: true,
  weight: ["400", "500", "600", "700"],
});

/**
 * Convenience: the exact className string every root layout puts on <html>.
 * One export → the two trees can never disagree about which variables exist.
 */
export const fontVariables = `${inter.variable} ${lora.variable}`;
