import prLocalClientApi from "@/lib/axios/prLocalClientApi";

export async function POST(req: Request) {
  const { searchParams } = new URL(req.url);
  const bodyData = await req.json();

  const currentPage = Math.max(1, Number(searchParams.get("page")) || 1);
  const itemsPerPage = Math.max(1, Number(searchParams.get("pageSize")) || 12);
  // const selectedIndustry = searchParams.get("industry");
  // const searchQuery = searchParams.get("search")?.toLowerCase();

  try {
    const resp = await prLocalClientApi.post("report/mrr/list", bodyData, {
      params: {
        page: currentPage,
        limit: itemsPerPage,
      },
    });

    const reportData = resp.data;

    const {
      statusCode,
      message,
      page,
      limit,
      totalPages: tp,
      data: productsList,
    } = reportData;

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

// const mcrReportsList = [
//   {
//     id: 1,
//     name: "Agriculture",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 2,
//     name: "Chemicals",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 3,
//     name: "Food and Beverages",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 4,
//     name: "Healthcare",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 5,
//     name: "Flavours and Fragrances",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 6,
//     name: "Packaging",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 7,
//     name: "Energy, Metals and Minerals",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 8,
//     name: "Operating Costs, Logistics and Utilities",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 9,
//     name: "Machinery, Electronics and Durables",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
// ];

// // Generate dummy products
// const allProducts = Array.from(
//   { length: 15 * mcrReportsList.length },
//   (_, i) => {
//     const industryName = mcrReportsList[Math.floor(i / 15)].name;
//     const image = mcrReportsList[Math.floor(i / 15)].image;
//     return {
//       id: i,
//       title: `${industryName} Product ${i + 1}`,
//       category: industryName,
//       industry: industryName,
//       image: image,
//       badge: "Email Delivery",
//       discount: i % 4 !== 0 ? undefined : "10%",
//       price: 3499,
//       currency: "USD",
//       currency_symbol: "$",
//       // description: `Key Questions Covered: Global Market Demand, Pricing Trends, Cost Breakdown, Market Dynamics`,
//       description: {
//         headline:
//           "Indium Acetate Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//         summary:
//           "Indium Acetate Manufacturing Plant Project Report thoroughly focuses on every detail that encompasses the cost of manufacturing. Our extensive cost model meticulously covers breaking down expenses around raw materials, labour, technology, and manufacturing expenses. This enables precise cost structure optimization and helps in identifying effective strategies to reduce the overall cash cost of manufacturing.",
//       },
//       // { headline: "Indium Acetate Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights", description: "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025." },
//       // { headline: "Indium Acetate Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights", description: "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025." },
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
//     totalPages: Math.ceil(items.length / itemsPerPage),
//     items: items.slice(start, end),
//   };
// };

// let filteredProducts: typeof allProducts;

// if (
//   selectedIndustry &&
//   mcrReportsList.some(({ name }) => name === selectedIndustry)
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

// const { items: paginatedProducts, totalPages } = paginate(filteredProducts);

// return new Response(
//   JSON.stringify({
//     message: "success",
//     page: currentPage,
//     pageSize: itemsPerPage,
//     totalPages,
//     data: paginatedProducts,
//   }),
//   {
//     status: 200,
//     headers: { "Content-Type": "application/json" },
//   }
// );

// const mcrReportsList = [
//   {
//     id: 1,
//     name: "Agriculture",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 2,
//     name: "Chemicals",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 3,
//     name: "Food and Beverages",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 4,
//     name: "Healthcare",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 5,
//     name: "Flavours and Fragrances",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 6,
//     name: "Packaging",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 7,
//     name: "Energy, Metals and Minerals",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 8,
//     name: "Operating Costs, Logistics and Utilities",
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 9,
//     name: "Machinery, Electronics and Durables",
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 10,
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   {
//     id: 11,
//     image: "/product-overview-image.webp",
//     label: "Startup Report",
//     date: "July 2025",
//     title:
//       "Indian Acetone Manufacturing Plant Project Report 2025: Cost Analysis, ROI, and Feasibility Insights",
//     summary:
//       "Explore a detailed breakdown of the Indian Acetone project with key insights, trends, and forecasts for 2025.",
//     tag: "New",
//   },
//   {
//     id: 12,
//     image: "/product-overview-image.webp",
//     label: "Market Insight",
//     date: "June 2025",
//     title: "Acetone Cost Trends and Market Overview for 2025",
//     summary:
//       "Comprehensive overview of current market dynamics and pricing projections.",
//   },
//   // ➕ Add more objects to simulate the full grid
// ];
