"use client";

// LangCodeProvider — 2026-10-13
//
// Publishes the language code of the localized route tree (`es`, `ja`,
// `zh-hans`, ...) to the forms/popups beneath it. Mounted ONCE, in
// src/app/(lang)/language_pages/[lang_code]/layout.tsx, so it wraps exactly the
// four localized RD subtrees (reports, cost-analysis, production-cost-report-
// store, resource-center) and nothing else. The EN tree has no provider, so
// useLangCode() returns "" there — that is the whole gate: only localized RD
// pages can ever send `language_code` (backend spec, Abhishek 2026-10-13).
//
// Context (not props) because the forms sit under components shared between the
// EN and localized trees, and context resolves where an element is RENDERED, so
// it also reaches popups opened from server-built banners and portalled to
// document.body (same reason BannerSamplePopupProvider works).
import { createContext, useContext } from "react";

const LangCodeContext = createContext<string>("");

export function LangCodeProvider({
  code,
  children,
}: {
  code: string;
  children: React.ReactNode;
}) {
  return (
    <LangCodeContext.Provider value={code}>{children}</LangCodeContext.Provider>
  );
}

/** Lowercase language code of the localized tree, or "" on the EN tree. */
export function useLangCode(): string {
  return useContext(LangCodeContext);
}
