// "use client";
import Banner from "@/components/ui/sections/newsletter-pdf/Banner";
import NewsLetterCaro from "@/components/ui/sections/newsletter-pdf/NewsLetterCaro";
import { CommodityNewsletterDetail } from "@/interfaces";
import { fetchNewsLetterDetail } from "@/lib/newsletter/api";
import { UrlParams } from "@/types";
import { seoImage, seoImageObj, pageTemporarilyUnavailable } from "@/utils/helpers";
import Image from "next/image";
import { notFound } from "next/navigation";
import React, { cache } from "react";
import Btn from "@/components/ui/common/Btn";
// Inline transient-failure fallback (2026-09-08): see the matching comment
// in reports/[slug]/layout.tsx for the full rationale.
import { revalidatePath } from "next/cache";
import TransientErrorFallback from "@/components/ui/common/TransientErrorFallback";

export const revalidate = 300; // Revalidate every 5 minutes

// ISR ELIGIBILITY (2026-07-10 — Phase 3 slug batch). This route already exported
// `revalidate = 300` above, but `revalidate` ALONE is INERT on a dynamic
// `[slug]` segment — with no generateStaticParams pass for the cache to attach
// to, the route still rendered `ƒ (Dynamic)` and re-rendered every request.
// Returning `[]` prerenders ZERO slugs at build while flipping the segment into
// ISR mode: `dynamicParams` defaults to true, so the first hit for any slug
// renders on-demand AND caches for `revalidate` seconds. CRASH-PREFLIGHT: data
// is fetched via axios (the cached getNewsLetterDetails) with a notFound()
// guard — no headers()/cookies()/getRootUrl() — so the cacheable render is safe.
export async function generateStaticParams() {
  return [];
}

const newsletterData = {
  heading: "The Commodity Compass 2025 Week 28 – Week 29",
  paragraphs: [
    "Steadily due to increased demand from investors, who are now seeking gold as a safe investment during uncertain times in the market. Several factors, such as economic instability, global conflicts (including the...",
    "When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.",
    "When we look at the current economic situation around the world, there are a few crucial factors to consider. First and foremost, concerns about inflation and shifts in central bank policies are playing a key role in impacting the market. Typically, when interest rates go up, gold becomes less attractive because it doesn't earn as much interest. However, the current scenario is more complex. Many investors are anxious that central banks may maintain high interest rates for an extended period, something that could hinder economic growth.",
    "Interestingly, this has paradoxically made gold more appealing as a hedge against potential policy mistakes or economic downturns. On top of that, when the U.S. dollar weakens as it has done occasionally, gold becomes cheaper for buyers using other currencies, creating another reason for prices to rise.",
    "Market sentiment remains cautious, with every price dip viewed as a buying opportunity rather than a sign of declining demand.",
    "As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.",
    "As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.",
    "As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold's traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.",
  ],
};

// const htmlFromEditor = `
//   <p>Interestingly, this has paradoxically made gold more appealing as a hedge against potential policy mistakes or economic downturns. On top of that, when the U.S. dollar weakens as it has done occasionally, gold becomes cheaper for buyers using other currencies, creating another reason for prices to rise.</p>
//   <p>Market sentiment remains cautious, with every price dip viewed as a buying opportunity rather than a sign of declining demand.</p>
//   <p>As we look ahead to the upcoming economic reports, such as the U.S. non-farm payrolls report, we can expect their potential impact on gold prices in the short term. If the figures come in lower than expected, it might prompt central banks to cut interest rates sooner, which would likely boost gold prices. Currently, with ongoing concerns about economic policies and fears of inflation, combined with gold’s traditional role as a haven, it appears that the metal is positioned well to perform strongly, at least for now.</p>
//   <ul>
//     <li>First key point about economic factors.</li>
//     <li>Second key point explaining interest rates effects.</li>
//     <li>Third key point on investor sentiment.</li>
//   </ul>
// `;

const getNewsLetterDetails = cache(async (slug: string) => {
  return await fetchNewsLetterDetail({ url: slug });
});

export async function generateMetadata({ params }: UrlParams) {
  const { slug } = await params;
  // Fetch newsletter details using the slug
  let response;
  try {
    response = await getNewsLetterDetails(slug);
  } catch {
    // Transient failure: fallback metadata. The page body below (same
    // generation pass) handles the revalidatePath call.
    return pageTemporarilyUnavailable;
  }

  if (!response || response.statusCode !== 200 || !response.data) {
    return {
      title: "Newsletter Detail",
      description: "Detailed view of the newsletter.",
    };
  }

  const seoData = response.data as CommodityNewsletterDetail;
  return {
    title: seoData.MetaTitle || "Procurement Resource",
        description: seoData.MetaDescription,
        alternates: {
          canonical: seoData.CanonicalUrl,
        },
        keywords: seoData.MetaKeywords,
        robots: {
          index: !!seoData.IsIndex,
          follow: !!seoData.IsFollow,
        },
        other: {
        "meta-tags": seoData.MetaTags,
          breadcrumb: seoData.BreadCrumb,
        },
        openGraph: {
          title: seoData.MetaTitle || "Procurement Resource",
          description: seoData.MetaDescription,
          url: seoData.CanonicalUrl,
          siteName: "Procurement Resource",
          type: "website",
          images: [seoImageObj],
        },
        twitter: {
          card: "summary_large_image",
          title: seoData.MetaTitle || "Procurement Resource",
          description: seoData.MetaDescription,
          images: [seoImage],
          site: "@cliqtax",
        },
  };  
}

const NewsletterPdf = async ({ params }: UrlParams) => {
  const { slug } = await params;

  // const response = await fetchNewsLetterDetail({ url: slug });
  let response;
  try {
    response = await getNewsLetterDetails(slug);
  } catch {
    // Transient (5xx/network) fetch failure. See reports/[slug]/layout.tsx
    // for the full rationale on inline-render + revalidatePath vs. throwing.
    try {
      revalidatePath(`/newsletter/${slug}`);
    } catch {
      // Best-effort — see reports/[slug]/layout.tsx for the full rationale.
    }
    return <TransientErrorFallback />;
  }

  if (!response || response.statusCode !== 200 || !response.data) {
    return notFound();
  }

  const {
    BreadCrumb,
    title,
    description,
    commodity_newsletter_images,
    pdf,
    linkedin_url,
  } = response.data as CommodityNewsletterDetail;

  return (
    <>
      <Banner breadCrumb={BreadCrumb} />
      <section className="bg-gray-1 stn-pad-x md:py-[50px] py-[25px]">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-y-6 lg:gap-12 xl:gap-24">
          <div className="col-span-7 mx-auto bg-white p-4 rounded-xl">
            {/* <h2 className="stn-h2 text-black-1 font-semibold mb-6">{title}</h2> */}
            <h1 className="stn-h2 text-black-1 font-semibold mb-6">{title}</h1>
            <div className="space-y-5">
              <p
                className="text-black-2 space-y-5 md:text-lg text:base leading-relaxed"
                dangerouslySetInnerHTML={{ __html: description as TrustedHTML }}
              ></p>
              {false &&
                newsletterData.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-black-2 md:text-lg text:base leading-relaxed"
                  >
                    {para}
                  </p>
                ))}
              <div className="flex gap-2">
                {pdf && (
                  <Btn href={pdf} external target="_blank" rel="noopener noreferrer" pressScale={0.9}>
                    <Image
                      src="/pdf.webp"
                      width={50}
                      height={50}
                      alt="PDF Icon"
                      className="w-6 h-6"
                    />
                  </Btn>
                )}
                {linkedin_url && (
                  <Btn
                    href={linkedin_url}
                    external
                    target="_blank"
                    rel="noopener noreferrer"
                    pressScale={0.9}
                  >
                    <Image
                      src="/in.svg"
                      width={50}
                      height={50}
                      alt="linkedin Icon"
                      className="w-6 h-6"
                    />
                  </Btn>
                )}
              </div>
            </div>
          </div>
          <div className="col-span-5">
            <NewsLetterCaro
              altText={title}
              imageUrls={commodity_newsletter_images}
            />
          </div>
        </div>
      </section>
    </>
  );
};

export default NewsletterPdf;

{
  /* <div className="share-icon-sec">
  <div className="bunch-share-icon">
    <a href="https://d3jmviwbyolu2u.cloudfront.net/emr/newsletter/696dd28050e14-the-commodity-compass-newsletter-week-50-51-2025.pdf" target="_blank" className="all-btn-common-sec btn-save">
      <img src="https://www.expertmarketresearch.com/assets/image/newsletter-detail/pdf.png" className="img-fluid" alt=".....">
    </a>
    <a href="https://www.linkedin.com/feed/update/urn:li:activity:7417907204508422144/" target="_blank" className="all-btn-common-sec btn-save">
      <img src="https://www.expertmarketresearch.com/assets/image/newsletter-detail/lnd.png" className="img-fluid" alt=".....">
      </a>
  </div>
</div> */
}
