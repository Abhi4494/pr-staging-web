// import { fetchRedirectUrl } from "@/lib/common/api";
import { NextResponse } from "next/server";

// This function will handle requests to dynamic `.xml` routes
export async function GET(req: Request) {
  const temp = new URL(req.url);

  const { pathname } = temp;

  // Only handle .xml requests (sitemaps) — skip everything else
  if (pathname.split(".").at(-1) !== "xml") {
    return NextResponse.redirect(new URL("/error-404", req.url));
  }

  try {
    const response = await fetch(
      `${process.env.NEXT_PUBLIC_ADMIN_BASE_URL}/${pathname}`,
    );
    if (response.status !== 200) {
      return NextResponse.redirect(new URL("/error-404", req.url));
    }
    const xmlText = await response.text();

    return new NextResponse(xmlText, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  } catch (err) {
    console.error("Error fetching sitemap:", err);
    return NextResponse.redirect(new URL("/error-404", req.url));
  }
}

// // import { NextResponse } from 'next/server';
// // import { SitemapStream, streamToPromise } from 'sitemap';
// // // import { Readable } from 'stream';

// // export async function GET() {
// //   // List your routes here. This can be dynamically generated or manually specified.
// //   const pages = [
// //     { url: '/', changefreq: 'daily', priority: 1.0 },
// //     { url: '/about', changefreq: 'monthly', priority: 0.7 },
// //     { url: '/contact', changefreq: 'monthly', priority: 0.7 },
// //     // Add more routes dynamically if needed
// //   ];

// //   // Create a readable stream from your pages array
// //   const stream = new SitemapStream({ hostname: 'http://localhost:3000' });

// //   // Push all URLs to the stream
// //   pages.forEach((page) => {
// //     stream.write(page);
// //   });

// //   stream.end();

// //   // Convert the stream to a string
// //   const sitemap = await streamToPromise(stream).then((data) => data.toString());

// //   // Return the sitemap as a response
// //   return new NextResponse(sitemap, {
// //     headers: {
// //       'Content-Type': 'application/xml',
// //     },
// //   });
// // }
