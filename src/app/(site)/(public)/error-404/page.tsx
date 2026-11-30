// ─────────────────────────────────────────────────────────────────────────────
// 2026-08-26 — REMOVED the module-level `"use server"` directive that used to
// sit on line 1 of this file.
//
// WHY IT WAS A BUG (evidenced from a real prod build):
//   `"use server"` at the TOP OF A MODULE does not mean "this is a server
//   component" — it declares the whole module a SERVER ACTIONS module, so every
//   export is compiled into a callable Server Action with a content-hashed id.
//   `.next/server/server-reference-manifest.json` proved it: the only two
//   actions in the ENTIRE app were this file's `generateMetadata` and its
//   `default` export (the page component itself):
//       00f3b3b2…  exportedName: "generateMetadata"
//       7fd99404…  exportedName: "default"
//   Consequences seen in the PM2 error log:
//     • `Failed to find Server Action "…". This request might be from an older
//       or newer deployment.` — those ids are rebuilt on every deploy, and this
//       route is high-traffic (the `[page]` catch-all redirects every mistyped
//       URL to /error-404), so any POST carrying a stale id lands here.
//     • `Functions cannot be passed directly to Client Components … [function]`
//       — the page component is handed to the RSC serializer as an action
//       REFERENCE (a bare function at the root of the payload), which is
//       exactly the shape that error prints.
//   App-Router pages are server components BY DEFAULT; the directive bought
//   nothing and only registered these accidental actions.
//
// OLD (preserved per repo rule "never delete old code"):
//   "use server";
// ─────────────────────────────────────────────────────────────────────────────
import React from "react";
import ErrorPage from "@/components/ui/sections/error-404/ErrorPage";
import { fetchSeoData } from "@/lib/seo-data/api";

const ErrorSec = () => {
  return (
    <>
      <ErrorPage />
    </>
  );
};

export default ErrorSec;

export async function generateMetadata() {
  const apiBody = {
    slug: "pagenotfound",
  };

  const response = await fetchSeoData(apiBody);

  if (response === null) return;
  if (response.statusCode !== 200) return;

  const seoData = response.data;

  if (seoData === undefined || seoData === null) return;
  if (!seoData ) return;

  return {
    title: seoData.MetaTitle || "Page Not Found",
    description: seoData.MetaDescription || "Page Not Found",
    alternates: {
      canonical: seoData.CanonicalUrl || "/pagenotfound",
    },
    keywords: seoData.MetaKeywords || "Page Not Found",
    robots: {
      index: !!seoData.IsIndex,
      follow: !!seoData.IsFollow,
    },
    other: {
      "meta-tags": seoData.MetaTags || null,
      breadcrumb: seoData.BreadCrumb || "Page Not Found",
    },
  };
}
