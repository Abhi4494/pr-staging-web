// export async function GET(req:Request){
//     const {searchParams} = new URL(req.url);
//     const searchTerm = searchParams.get("search");

//       const industries = [
//     {
//       id: 1,
//       name: "Agriculture",
//       productCount: "120+ products",
//       icon: "/industrial-products-covered/Agriculture.webp",
//       alt: "",
//       isActive: true,
//     },
//     {
//       id: 2,
//       name: "Chemicals",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/chemicals.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 3,
//       name: "Food and Beverages",
//       productCount: "120+ products",
//       icon: "/industrial-products-covered/food-and-beverages.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 4,
//       name: "Healthcare",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/Healthcare.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 5,
//       name: "Flavours and Fragrances",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/flavours-and-fragrances.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 6,
//       name: "Packaging",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/packaging.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 7,
//       name: "Energy, Metals and Minerals",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/energy-metals-and-minerals.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 8,
//       name: "Operating Costs, Logistics and Utilities",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/operating-costs-logistics-and-utilities.webp",
//       alt: "",
//       isActive: false,
//     },
//     {
//       id: 9,
//       name: "Machinery, Electronics and Durables",
//       productCount: "100+ products",
//       icon: "/industrial-products-covered/forklift-truck-3d-model-in-blue-and-purple-theme.webp",
//       alt: "",
//       isActive: false,
//     },
//   ];

//   const initialProductsList = Array.from({ length: 15 * 9 }, (_, i) => ({
//     id: i,
//     // title: `1,1-Difluoroethane`,
//     title: `${industries[Math.floor(i / 15)]["name"]} product ${i + 1}`,
//     category: `${industries[Math.floor(i / 15)]["name"]}`,
//     industry: `${industries[Math.floor(i / 15)]["name"]}`,
//     description: `Key Questions Covered: Global Market Demand, Pricing Trends, Cost Breakdown, Market Dynamics`,
//     reports: [
//       {
//         title: `Global Market Demand`,
//         description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//       },
//       {
//         title: `Pricing Trends`,
//         description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//       },
//       {
//         title: `Market Dynamics`,
//         description: `Key Questions Covered in our Colloidal Silica Manufacturing Plant Report`,
//       },
//     ],
//   }));

  

// }