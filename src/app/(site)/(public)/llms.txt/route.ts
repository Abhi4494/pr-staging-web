import { fetchLlmsTxt } from "@/lib/seo-data/api";
import { NextResponse } from "next/server";
import { readFileSync } from "fs";
import { join } from "path";

// =========================================================================
// force-dynamic — same fix as /robots.txt (see that route.ts for the full
// writeup): a handler with no dynamic API access gets statically prerendered
// at `next build` and frozen with a long s-maxage, so an admin re-upload of
// the llms.txt file would never be picked up without a rebuild. This forces
// the GET handler to re-run (and re-call fetchLlmsTxt()) on every request.
export const dynamic = "force-dynamic";

// "Always fresh" headers — same reasoning as ROBOTS_FRESH_HEADERS in
// /robots.txt/route.ts: no-store on every layer (CDN/browser) so an admin
// edit is live on the very next request, not delayed by an unpredictable
// upstream caching heuristic. llms.txt is off the user render path (crawler/
// LLM-agent only), so zero CWV cost.
const LLMS_TXT_FRESH_HEADERS = {
  "Content-Type": "text/plain; charset=utf-8",
  "Cache-Control": "no-store, max-age=0, must-revalidate",
  "CDN-Cache-Control": "no-store",
};

// Fallback only — served when nothing has been uploaded in the admin panel
// yet (API 404s) or the API call fails outright. Read straight from
// public/static_llms.txt (the last hand-maintained version, kept on disk per
// the same convention as static_robots.txt) so there's one source of truth
// instead of a second copy pasted into this file.
function readDefaultLlmsTxt(): string {
  try {
    return readFileSync(join(process.cwd(), "public", "static_llms.txt"), "utf-8");
  } catch (err) {
    console.error("Error reading public/static_llms.txt fallback:", err);
    return "# Procurement Resource\n\nHomepage: https://www.procurementresource.com";
  }
}

export async function GET() {
  const content = await fetchLlmsTxt();

  if (!content) {
    return new NextResponse(readDefaultLlmsTxt(), {
      status: 200,
      headers: LLMS_TXT_FRESH_HEADERS,
    });
  }

  return new NextResponse(content, {
    status: 200,
    headers: LLMS_TXT_FRESH_HEADERS,
  });
}
