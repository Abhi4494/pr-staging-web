import prLocalClientApi from "@/lib/axios/prLocalClientApi";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const bodyData = await req.json();

  const currentPage = Math.max(1, Number(searchParams.get("page")) || 1);
  const itemsPerPage = Math.max(1, Number(searchParams.get("pageSize")) || 12);
  // const selectedIndustry = searchParams.get("industry");
  // const searchQuery = searchParams.get("search")?.toLowerCase();

  try {
    const resp = await prLocalClientApi.post("product/list", bodyData, {
      params: {
        // product_type: "PCR",
        // category_id: selectedIndustry,
        // search_text: searchQuery,
        page: currentPage,
        limit: itemsPerPage,
      },
    });

    const productData = resp.data;

    const {
      statusCode,
      message,
      page,
      limit,
      totalPages: tp,
      data: productsList,
    } = productData;

    return new Response(
      JSON.stringify({
        status: statusCode,
        message: message,
        page: page,
        pageSize: limit,
        totalPages: tp,
        data: productsList,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }
    );
  } catch (err) {
    return new Response(
      JSON.stringify({
        message: "An error occurred while processing your request.",
        error:
          typeof err === "object" && err !== null && "message" in err
            ? (err as { message?: string }).message
            : "Unknown error",
      }),
      {
        status:
          typeof err === "object" && err !== null && "status" in err
            ? (err as { status?: number }).status
            : 500, // You can change the status code based on the error
        headers: { "Content-Type": "application/json" },
      }
    );
  }
}

// // industries
// const industryList = [
//   {
//     id: 1,
//     name: "Agriculture",
//     productCount: "120+ products",
//     icon: "/industrial-products-covered/Agriculture.webp",
//     alt: "",
//     isActive: true,
//   },
//   {
//     id: 2,
//     name: "Chemicals",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/chemicals.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 3,
//     name: "Food and Beverages",
//     productCount: "120+ products",
//     icon: "/industrial-products-covered/food-and-beverages.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 4,
//     name: "Healthcare",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/Healthcare.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 5,
//     name: "Flavours and Fragrances",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/flavours-and-fragrances.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 6,
//     name: "Packaging",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/packaging.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 7,
//     name: "Energy, Metals and Minerals",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/energy-metals-and-minerals.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 8,
//     name: "Operating Costs, Logistics and Utilities",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/operating-costs-logistics-and-utilities.webp",
//     alt: "",
//     isActive: false,
//   },
//   {
//     id: 9,
//     name: "Machinery, Electronics and Durables",
//     productCount: "100+ products",
//     icon: "/industrial-products-covered/forklift-truck-3d-model-in-blue-and-purple-theme.webp",
//     alt: "",
//     isActive: false,
//   },
// ];

// // Generate dummy products
// const allProducts = Array.from(
//   { length: 15 * industryList.length },
//   (_, i) => {
//     const industryName = industryList[Math.floor(i / 15)].name;
//     return {
//       id: i,
//       title: `${industryName} Product ${i + 1}`,
//       category: industryName,
//       industry: industryName,
//       description: `Key Questions Covered: Global Market Demand, Pricing Trends, Cost Breakdown, Market Dynamics`,
//       reports: [
//         {
//           title: "Global Market Demand",
//           description:
//             "Key Questions Covered in our Colloidal Silica Manufacturing Plant Report",
//         },
//         {
//           title: "Pricing Trends",
//           description:
//             "Key Questions Covered in our Colloidal Silica Manufacturing Plant Report",
//         },
//         {
//           title: "Market Dynamics",
//           description:
//             "Key Questions Covered in our Colloidal Silica Manufacturing Plant Report",
//         },
//       ],
//     };
//   }
// );

// // Group products by industry
// const productsByIndustry = new Map<string, typeof allProducts>();
// allProducts.forEach((product) => {
//   const key = product.industry;
//   if (!productsByIndustry.has(key)) productsByIndustry.set(key, []);
//   productsByIndustry.get(key)!.push(product);
// });

// // Helper for pagination
// const paginate = (items: typeof allProducts) => {
//   const start = (currentPage - 1) * itemsPerPage;
//   const end = start + itemsPerPage;
//   return {
//     totalPages1: Math.ceil(items.length / itemsPerPage),
//     items: items.slice(start, end),
//   };
// };

// let filteredProducts: typeof allProducts;

// if (
//   selectedIndustry &&
//   industryList.some(({ name }) => name === selectedIndustry)
// ) {
//   filteredProducts = productsByIndustry.get(selectedIndustry) || [];
// } else {
//   filteredProducts = allProducts;
// }

// // Apply search filter if present
// if (searchQuery) {
//   filteredProducts = filteredProducts.filter((product) =>
//     product.title.toLowerCase().includes(searchQuery)
//   );
// }

// const { items: paginatedProducts, totalPages1 } =
//   paginate(filteredProducts);

// return new Response(
//       JSON.stringify({
//         message1: "success",
//         page1: currentPage,
//         pageSize1: itemsPerPage,
//         totalPages1,
//         data1: paginatedProducts,
//       }),
//       {
//         status: 200,
//         headers: { "Content-Type": "application/json" },
//       }
//     );
