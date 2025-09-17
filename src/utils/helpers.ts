import { API_BLOG_TYPE, PCR_API_PRODUCT_TYPE } from "@/types";

export function groupByChunk<T>(items: T[], chunkSize: number): T[][] {
  const grouped: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    grouped.push(items.slice(i, i + chunkSize));
  }

  return grouped;
}

export function isEven(n: number) {
  return n % 2 === 0;
}
export function isOdd(n: number) {
  return n % 2 !== 0;
}

export const IS_ENV_LOCAL = process.env.NEXT_PUBLIC_ENV === "development";

export function convertDataToProductTypeData(data: PCR_API_PRODUCT_TYPE[]) {
  return data.map((d: PCR_API_PRODUCT_TYPE) => ({
    id: d.ProductID,
    title: d.Name,
    industryId: d.CategoryID,
    description: d.PCReportDescription,
    url: d.Url,
    reports:
      d.pcr_report_list.length > 0
        ? d.pcr_report_list.map((r) => ({
            id: r.PCReportID,
            ...r,
          }))
        : [],
  }));
}

export function convertDataToBlogList(data: API_BLOG_TYPE[]) {
  const convertedData = data.map((d: API_BLOG_TYPE) => {
    // console.log(d, "d");
    return {
      id: d.BlogID,
      headline: d.Title,
      content: d.ShortDescription,
      date: d.PublishedDate,
      // blogBgImage: `/blog-listing/blog-${Math.floor(i % 7)}.webp`,
      blogBgImage: d.CardImage,
      Url: d.Url,
    };
  });
  return convertedData;
}

export const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;
export const randFloat = (min: number, max: number) =>
  Math.random() * (max - min) + min;
