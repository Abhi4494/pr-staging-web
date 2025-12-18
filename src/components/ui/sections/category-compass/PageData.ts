const constantVariables = {
  imageCommonUrl: "/category-compass/",
  altText: "",
  counterTarget: 3133,
  counterContent: "+",
  counterDuration: 4000,
  counterClassNames:
    "text-[30px] md:text-[38px] lg:text-[43px] font-normal font-heading",
  counterParaText: "Our Products",
  carouselCommonText: "Agriculture, Farming and Commodity",
};
//vercel

export const categoryCompassData = {
  bannerData: {
    h1text: "Category Compass",
    paraText:
      "Stay ahead of the competition with data-driven category intelligence, partner with us to transform insights into actionable sourcing and negotiation strategies.",
    breadcrumbsList: [
      { name: "home", href: "/", isCurrent: false },
      { name: "Service", href:"/service", isCurrent: false },
      { name: "Category Compass", isCurrent: true },
    ],
    backgroundUrl: "",
    sectionClassName: "text-white ",
    containerClassName: `bg-[url('/category-compass/banner.webp')] bg-cover bg-no-repeat lg:py-[80px]`,
    // leftColClassName: "xl:w-1/2",
    leftColClassName: "md:w-2/3 lg:w-1/2",
  },
  CategoryListData: {
    isCommonBtnText: true,
    buttonText: "Learn More",
    IsContentAlternate: true,
    rows: [
      {
        id: 1,
        imageUrl: `${constantVariables.imageCommonUrl}competitor_benchmarking.webp`,
        altText: "",
        content: {
          h2text: "Competitor Benchmarking",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
      {
        id: 2,
        imageUrl: `${constantVariables.imageCommonUrl}category_insights.webp`,
        altText: "",
        content: {
          h2text: "Category Insights",
          paraText:
            "Stay ahead of market shifts with category-level views on demand, pricing, margins, and risk drivers across your key commodities.",
        },
      },
      {
        id: 3,
        imageUrl: `${constantVariables.imageCommonUrl}should_cost_model.webp`,
        altText: "",
        content: {
          h2text: "Should Cost Model",
          paraText:
            "Build AI-enabled Should cost models that break down raw materials, conversion costs, overheads, and margins so you canz benchmark supplier quotes and negotiate with data-backed confidence.",
        },
      },
      {
        id: 4,
        imageUrl: `${constantVariables.imageCommonUrl}regulatory_landscape.webp`,
        altText: "",
        content: {
          h2text: "Regulatory Landscape",
          paraText:
            "Use forward-looking regulatory intelligence to anticipate disruptions, adjust sourcing strategies, and stay compliant in priority markets.",
        },
      },
      {
        id: 5,
        imageUrl: `${constantVariables.imageCommonUrl}packaging_consulting.webp`,
        altText: "",
        content: {
          h2text: "Packaging Consulting",
          paraText:
            "Optimise  packaging categories with insights on materials, formats, and suppliers to balance cost, performance, and sustainability.",
        },
      },
    ],
  },
  IntroductionSectionData: {
    h2Text: "Introduction",
    paraText:
      "Unlock a structured view of your categories with customised analyses on prices, suppliers, and risk drivers, tailored to your industry's realities and decision cycles.",
    counters: [
      {
        id: 1,
        target: constantVariables.counterTarget,
        duration: constantVariables.counterDuration,
        content: constantVariables.counterContent,
        className: constantVariables.counterClassNames,
        paraText: constantVariables.counterParaText,
      },
      {
        id: 1,
        target: constantVariables.counterTarget,
        duration: constantVariables.counterDuration,
        content: constantVariables.counterContent,
        className: constantVariables.counterClassNames,
        paraText: constantVariables.counterParaText,
      },
      {
        id: 1,
        target: constantVariables.counterTarget,
        duration: constantVariables.counterDuration,
        content: constantVariables.counterContent,
        className: constantVariables.counterClassNames,
        paraText: constantVariables.counterParaText,
      },
    ],
  },
  IndustriesWeServeData: {
    h2Text: "Industries we served",
    paraText:
      "Gain valuable insights with our customizable reports, tailored to your industry needs and designed to drive informed business",
    carouselData: [
      {
        id: 1,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider06.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 2,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider07.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 3,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider08.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 4,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider09.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 5,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider10.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 6,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider01.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 7,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider02.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 8,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider03.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 9,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider04.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 10,
        type: "card",
        imageUrl: `${constantVariables.imageCommonUrl}slider05.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
    ],
  },
};
