import { PCR_API_PRODUCT_TYPE } from "@/types";

export function groupByChunk<T>(items: T[], chunkSize: number): T[][] {
  const grouped: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    grouped.push(items.slice(i, i + chunkSize));
  }

  return grouped;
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
