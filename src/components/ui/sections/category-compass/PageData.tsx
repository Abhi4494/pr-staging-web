const constantVariables = {
  imageCommonUrl: "/category-compass/",
};

export const categoryCompassData = {
  bannerData: {
    h1text: "Category Compass",
    paraText:
      "Stay ahead of the competition with our comprehensive press releases. Become our partner to change insightful analysis to actionable strategic decision that drive business growth",
    breadcrumbsList: [
      { name: "home", href: "/", isCurrent: false },
      { name: "Reports", isCurrent: true },
    ],
    backgroundUrl: "",
    sectionClassName: "text-white ",
    containerClassName: `bg-[url('/category-compass/banner.webp')] bg-cover bg-no-repeat md:py-[80px]`,
    leftColClassName: "xl:w-1/2",
  },
  CategoryListData: {
    isCommonBtnText: true,
    buttonText: "Learn More",
    IsContentAlternate: true,
    rows: [
      {
        id: 1,
        imageUrl: `${constantVariables.imageCommonUrl}competitor_benchmarking.webp`,
        content: {
          h2text: "Competitor Benchmarking",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
      {
        id: 2,
        imageUrl: `${constantVariables.imageCommonUrl}category_insights.webp`,
        content: {
          h2text: "Category Insights",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
      {
        id: 3,
        imageUrl: `${constantVariables.imageCommonUrl}should_cost_model.webp`,
        content: {
          h2text: "Should Cost Model",
          paraText:
            "Assess supplier performance based on quality, reliability, and sustainability metrics to foster better partnerships.",
        },
      },
      {
        id: 4,
        imageUrl: `${constantVariables.imageCommonUrl}regulatory_landscape.webp`,
        content: {
          h2text: "Regulatory Landscape",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
      {
        id: 5,
        imageUrl: `${constantVariables.imageCommonUrl}packaging_consulting.webp`,
        content: {
          h2text: "Packaging Consulting",
          paraText:
            "Develop comprehensive risk management frameworks to mitigate supply chain disruptions and ensure business continuity.",
        },
      },
    ],
  },
};
