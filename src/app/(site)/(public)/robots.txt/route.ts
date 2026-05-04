import { fetchHeadScript } from "@/lib/seo-data/api";
import { NextResponse } from "next/server";

const DEFAULT_ROBOTS = `# Allow all crawlers
User-agent: *
Allow: /

# Disallow admin and API routes
Disallow: /api/
Disallow: /admin/
Disallow: /_next/

# Sitemap location
Sitemap: https://procurementresource.com/sitemap.xml`;

export async function GET() {
  try {
    // Step 1: Get the RobotFile URL from the admin panel API
    const seoData = await fetchHeadScript();
    const robotFileUrl = seoData?.data?.RobotFile;

    if (!robotFileUrl) {
      return new NextResponse(DEFAULT_ROBOTS, {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }

    // Step 2: Fetch the actual file content from the admin URL
    const fileResponse = await fetch(
      `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`,
    );

    if (!fileResponse.ok) {
      return new NextResponse(DEFAULT_ROBOTS, {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }

    const robotsContent = await fileResponse.text();

    // Step 3: Serve it as text/plain on /robots.txt
    return new NextResponse(robotsContent, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  } catch (error) {
    console.error("Error serving robots.txt:", error);
    return new NextResponse(DEFAULT_ROBOTS, {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
