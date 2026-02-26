import { fetchHeadScript } from "@/lib/seo-data/api";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    // Step 1: Get the RobotFile URL from the admin panel API
    const seoData = await fetchHeadScript();
    const robotFileUrl = seoData?.data?.RobotFile;
    console.log("Fetched RobotFile URL:", robotFileUrl);

    if (!robotFileUrl) {
      return new NextResponse("User-agent: *\nAllow: /", {
        status: 200,
        headers: { "Content-Type": "text/plain" },
      });
    }

    // Step 2: Fetch the actual file content from the admin URL
    // const fileResponse = await fetch(robotFileUrl);
    const fileResponse = await fetch(
      `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${robotFileUrl}`,
    );

    // // Return the XML content with the correct content type
    // return new NextResponse(xmlText, {
    //   headers: {
    //     "Content-Type": "application/xml",
    //   },
    // });

    if (!fileResponse.ok) {
      return new NextResponse("User-agent: *\nAllow: /", {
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
    return new NextResponse("User-agent: *\nAllow: /", {
      status: 200,
      headers: { "Content-Type": "text/plain" },
    });
  }
}
