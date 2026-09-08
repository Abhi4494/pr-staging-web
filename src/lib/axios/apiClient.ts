import axios from "axios";


if (!process.env.NEXT_PUBLIC_LOCAL_BASE_URL) {
  throw new Error("NEXT_PUBLIC_LOCAL_BASE_URL is not defined");
}

if (!process.env.NEXT_PUBLIC_API_KEY) {
  throw new Error("NEXT_PUBLIC_API_KEY is not defined");
}


const baseURL = process.env.NEXT_PUBLIC_LOCAL_BASE_URL;
const apiKey = process.env.NEXT_PUBLIC_API_KEY;

// ─────────────────────────────────────────────────────────────────────────────
// Server-only internal base URL (2026-09-08 — outage follow-up, see backend
// writeup dummy/feedback/2026-09-08-admin-api-internal-url-outage-feedback.md)
// ─────────────────────────────────────────────────────────────────────────────
// The website and the Admin API run on the SAME physical server (Node Admin
// API on :4000, Next.js frontend on :3000 — confirmed by backend 2026-09-08),
// but every server-side call was going out through the Admin API's PUBLIC
// domain and back in through IIS/ARR — a pure-waste public-internet round
// trip. Traced as a contributor to the 2026-09-07 503/502.3 outage: a burst
// of admin saves + this unnecessary round trip overloaded the box (4 CPU
// cores, SQL Server Express capped at 1GB).
//
// ADMIN_API_INTERNAL_URL is deliberately NOT prefixed with NEXT_PUBLIC_ — that
// prefix bakes a value into the BROWSER bundle, and a visitor's browser trying
// to reach "localhost:4000" would be trying to reach their own machine, not
// the server. It is also deliberately OPTIONAL (falls back to the existing
// public URL): local dev machines and Vercel preview deployments have nothing
// listening on localhost:4000, so leaving it unset must reproduce today's
// exact (slower but correct) behavior, not break.
//
// resolveAdminApiBaseURL() is the ONE place that decides which URL a given
// call site gets: server-side execution (typeof window === "undefined") uses
// the internal shortcut when configured; anything that runs in the visitor's
// own browser MUST keep using the public NEXT_PUBLIC_* URL, since an internal
// address is unreachable from outside the server. Both prLocalClientApi.ts
// and prApiClientWithoutContent.tsx call this instead of reading
// NEXT_PUBLIC_LOCAL_BASE_URL directly.
export function resolveAdminApiBaseURL(): string {
  if (typeof window === "undefined") {
    return process.env.ADMIN_API_INTERNAL_URL || baseURL;
  }
  return baseURL;
}

export function getServiceUrl(servicePath: string) {
  if (servicePath.startsWith("http://") || servicePath.startsWith("https://")) {
    return servicePath;
  }

  // OLD (preserved per memory rule): return `${baseURL}${servicePath}`;
  // Both current callers (prLocalClientApi.ts, prApiClientWithoutContent.tsx)
  // pass an absolute URL, so this branch is unreached today — updated anyway
  // so a future relative-path caller gets the same internal/public split.
  return `${resolveAdminApiBaseURL()}${servicePath}`;
}

export function createServiceClient(servicePath: string) {
  return axios.create({
    baseURL: getServiceUrl(servicePath),
    timeout: 30000,
    headers: {
      "x-auth-token": `${apiKey}`,  // Send the x-auth-token in the header
      "Content-Type": "application/json",   // Optional: ensure the correct content type
    },
  });
}

export function createServiceClientWithoutSettingContent(servicePath: string) {
  return axios.create({
    baseURL: getServiceUrl(servicePath),
    timeout: 30000,
    headers: {
      "x-auth-token": `${apiKey}`,  // Send the x-auth-token in the header
      // "Content-Type": "application/json",   // Optional: ensure the correct content type
    },
  });
}
// http://localhost:3000/industrial-products-list