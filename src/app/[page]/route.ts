import { fetchRedirectUrl } from "@/lib/common/api";
import { NextResponse } from "next/server";
// import { parseString } from 'xml2js';

// This function will handle requests to dynamic `.xml` routes
export async function GET(req: Request) {
  console.log("second");
  const temp = new URL(req.url);

  const { pathname } = temp;

  try {
    if (pathname.split(".").at(-1) !== "xml") {
      // notFound();
      const response = await fetchRedirectUrl(req.url);
      if (response) {
        const data = response.data;
        const redirectUrl = data.NewUrl;
        return NextResponse.redirect(redirectUrl, 301);
      }
      return NextResponse.redirect(new URL("/error-404", req.url));
      // Manually render your custom 404 page HTML or use an HTML file
    }
    // Fetch the sitemap XML based on the dynamic `page` parameter
    const response = await fetch(
      // `https://your-api-endpoint.com/${temp}-sitemap.xml`
      `${process.env.NEXT_PUBLIC_SITEMAP_BASE_URL}/${pathname}`,
    );
    if (response.status !== 200) {
      // notFound();
      return NextResponse.redirect(new URL("/error-404", req.url));
    }
    const xmlText = await response.text();

    // Return the XML content with the correct content type
    return new NextResponse(xmlText, {
      headers: {
        "Content-Type": "application/xml",
      },
    });
  } catch (err) {
    console.error("Error fetching sitemap:", err);
    // return NextResponse.error();
    // notFound();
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
