import { fetchIndustries } from "@/lib/pcr/api";

export async function loadIndustries() {
  const resp = await fetchIndustries();
  const industryData = resp.data.map(
    (d: {
      CategoryId: number;
      CategoryName: string;
      productCount: number;
      CategoryIcon: string;
      Url: string;
    }) => {
      return {
        id: d.CategoryId,
        name: d.CategoryName,
        productCount: `${d.productCount}+ products`,
        // icon: `/industrial-products-covered/${d.Url}.webp`,
        icon: d.CategoryIcon,
        alt: "",
        isActive: false,
      };
    }
  );

  if (resp.statusCode === 200) {
    return industryData;
  }
}
