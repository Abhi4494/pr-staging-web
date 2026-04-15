import CommonFaq from "@/components/ui/common/faqs/Index";
import StaticTestimonial from "@/components/ui/common/testimonials/StaticTestimonials";
import CaseStudyComplexity from "@/components/ui/sections/complexity-reduction/CaseStudyComplexity";
import AboutOurTool from "@/components/ui/sections/cost-model/AboutOurTool";
import Banner from "@/components/ui/sections/cost-model/Banner";
import CostDashboard from "@/components/ui/sections/cost-model/CostDashboard";
import OperationDash from "@/components/ui/sections/cost-model/OperationDash";
import OurMethodologyCost from "@/components/ui/sections/cost-model/OurMethodologyCost";
import { pageSeoData } from "@/utils/api.helpers";
import JsonLdHead from "@/components/seo/JsonLdHead";
import { generateBreadcrumbSchema } from "@/lib/seo-data/breadcrumbSchema";

const contentData = {
  title: "Case Studies",
  navs: [
    {
      id: 1,
      label: "Case Study 1",
      isActive: true,
      href: "/complexity-reduction/overview",
      content: {
        // header: "Stronger Supplier Negotiations",
        header: "Chemical Manufacturer",
        subDescription: "Strengthening Negotiation Control Through Should-Cost Intelligence",
        desClass: "flex items-baseline gap-2",
        // description: [
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Validate supplier cost breakdowns with a detailed should-cost model</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Separate genuine cost changes from price padding</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Build fact-based negotiation decks with visuals pulled directly from the dashboards</span>",
        // ],
        description: [
          "A specialty chemical manufacturer lacked clarity on how supplier prices were constructed across key raw materials, limiting negotiation effectiveness. Procurement Resource developed a Digital Cost Model covering 10 materials, including Ammonia, Caustic Soda, Soda Ash, Sodium Sulphate, and Phosphoric Acid. The model detailed cost structures across raw materials, energy, labour, overheads, and CAPEX, enabling accurate should-cost analysis across suppliers and regions. This supported stronger negotiations and improved cost control across critical chemical intermediates.",
        ],
        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
    {
      id: 2,
      label: "Case Study 2",
      isActive: false,
      href: "/complexity-reduction/impact",
      content: {
        // header: "Budgeting and Forecasting",
        header:
          "FMCG Company",
        subDescription: "Improving Price Transparency in Supplier Negotiations",
        desClass: "flex items-baseline gap-2",
        // description: [
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Use historical cost progression to build realistic budgets</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Stress-test future scenarios on feedstock, utilities, and FX</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Align procurement, finance, and operations on one set of numbers</span>",
        // ],
        description: [
          "An FMCG company sourcing shampoo products lacked visibility into supplier price structures across raw materials, packaging, utilities, and overheads. Procurement Resource developed a Digital Cost Model that standardised cost components across suppliers and regions, enabling accurate should-cost analysis and stronger negotiation outcomes.",
        ],
        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },

    {
      id: 3,
      label: "Case Study 3",
      isActive: false,
      href: "/complexity-reduction/overview",
      content: {
        // header: "Make-vs-Buy and CAPEX Decisions",
        header: "Packaging Company",
        subDescription: "Clarifying Cost Differences Across Grades and Routes",
        desClass: "flex items-baseline gap-2",
        // description: [
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Compare internal production cost to external supply options</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Evaluate payback for new capacity, process changes, or technology upgrades</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Support board-level decisions with clear cost projections</span>",
        // ],
        description: [
          "A packaging manufacturer producing LLDPE products struggled to compare costs across grades and manufacturing routes. Procurement Resource built a Digital Cost Model mapping process-level costs and inputs, supporting clearer pricing decisions, benchmarking, and margin control.",
        ],

        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
    {
      id: 4,
      label: "Case Study 4",
      isActive: false,
      href: "/complexity-reduction/overview",
      content: {
        // header: "Portfolio and Market Strategy",
        header: "Agro-Based Company",
        subDescription: "Controlling Cost Volatility in Fertilizer Production",
        desClass: "flex items-baseline gap-2",
        // description: [
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Understand which products, grades, and markets offer the best contribution after full cost</span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Prioritise categories for sourcing events and long-term contracts </span>",
        //   "<span class='min-w-3 h-3 bg-purple-1 flex'></span><span class=''>Align commercial pricing with the true cost base</span>",
        // ],
        description: [
          "An agro-based company producing Triple Superphosphate faced ongoing budgeting and pricing challenges due to fluctuations in key raw materials, utilities, and energy inputs. Procurement Resource developed a Digital Cost Model that mapped detailed cost drivers, including phosphate rock, sulfur, energy consumption, and operational overheads. The solution enabled precise sensitivity analysis and scenario planning, helping the client achieve up to 82% improvement in cost visibility, strengthen sourcing decisions, and significantly enhance budgeting accuracy and pricing stability.",
        ],

        image: "/mcr-images/case-study.webp",
        buttonText: "View More",
      },
    },
  ],
};

const testimonials = [
  {
    id: 1,
    name: "Procurement Lead",
    role: "Global FMCG",
    image: "/homepage/testimonial_generic.webp",
    date: "15 January 2025",
    message:
      "Digital cost models have changed how we talk to suppliers. We now walk into reviews with a clear, quantified view of what the product should cost and which levers matter.",
  },
  {
    id: 2,
    name: "Cost Engineer",
    role: "Chemical Manufacturer",
    image: "/homepage/testimonial_generic.webp",
    date: "22 February 2025",
    message:
      "The simulator and sensitivity views save weeks of manual recalculation. We can change feedstock prices or yields in seconds and see the impact on cost immediately.",
  },
  {
    id: 3,
    name: "CFO",
    role: "Industrial Products Company",
    image: "/homepage/testimonial_generic.webp",
    date: "30 March 2025",
    message:
      "For strategic materials, this is now our single source of truth for should-costs. It has raised the quality of budgeting and negotiation discussions across the board.",
  },
];

const steps = [
  {
    title: "What is a Digital Cost Model?",
    description: [
      "A digital cost model is a structured, interactive representation of the full cost of producing a product. It covers raw materials, utilities, labour, overheads, co-products, CAPEX, financing, and packaging, and lets procurement teams see how each part contributes to the final price.",
    ],
  },
  {
    title: "How is this different from a spreadsheet cost model?",
    description: [
      "Traditional spreadsheets are static, hard to maintain, and usually sit with one person. The Digital Cost Model Tool is multi-user, visual, and scenario-ready, with version control, built-in sensitivity, and live dashboards that can be used directly during meetings.",
    ],
  },
  {
    title: "Who uses the Digital Cost Model Tool?",
    description: [
      "Typical users include category managers, strategic sourcing teams, cost engineers, finance partners, and plant or operations leads who need a consistent view of production cost.",
    ],
  },
  {
    title: "What data do we need to get started",
    description: [
      "We usually start with BOMs, consumption norms, plant cost sheets, utility tariffs, labour and overhead details, and recent supplier quotes. Market intelligence on feedstocks and utilities further strengthens the model.",
    ],
  },
  {
    title: "How often can the models be updated?",
    description: [
      "Models can be updated as often as required. Many clients refresh monthly or quarterly, while some critical categories are updated with every major market move.",
    ],
  },
  {
    title: "Can the tool connect with our existing systems?",
    description: [
      "Yes. Data can be imported from ERP or data warehouses via automated pipelines or standardized templates, depending on your IT environment and security requirements.",
    ],
  },
];

const CostModel = async () => {
  const apiBody = { slug: "should-cost-model" };
  let h1Text = "Should Cost Model";
  let breadCrumb = "Should Cost Model";

  const seoResp = await pageSeoData(apiBody);
  if (seoResp && seoResp.statusCode === 200 && seoResp.data) {
    h1Text = seoResp.data.page_name || h1Text;
    breadCrumb = seoResp.data.BreadCrumb || breadCrumb;
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Service", href: "service" },
    { name: breadCrumb, href: "should-cost-model" },
  ]);

  return (
    <>
      <JsonLdHead
        data={{ "@context": "https://schema.org", ...breadcrumbSchema }}
      />
      <div>
        <Banner h1Text={h1Text} breadCrumb={breadCrumb} />
        <AboutOurTool />
        <OperationDash />
        <CostDashboard />
        <CaseStudyComplexity content={contentData} />
        <OurMethodologyCost imageSrc={"/cost-model/our-methodology.png"} />
        <StaticTestimonial
          className="pt-12"
          containerClassName="py-10"
          testimonials={testimonials}
        />
        <CommonFaq steps={steps} />
      </div>
    </>
  );
};

export default CostModel;
