const constantVariables = {
  imageCommonUrl: "/commodity-compass/",
  carouselImageUrl: "/category-compass/",
  altText: "",
  carouselCommonText: "Agriculture, Farming and Commodity",
};

export const CommodityCompassData = {
  bannerData: {
    h1text: "Commodity Compass",
    paraText:
      "Stay ahead of the competition with our comprehensive press releases. Become our partner to change insightful analysis to actionable strategic decision that drive business growth",
    breadcrumbsList: [
      { name: "home", href: "/", isCurrent: false },
      { name: "Service", href: "/service", isCurrent: false },
      { name: "Commodity Compass", isCurrent: true },
    ],
    backgroundUrl: "",
    sectionClassName: "text-white ",
    containerClassName: `bg-[url('/commodity-compass/banner.webp')] bg-cover bg-no-repeat lg:py-[80px]`,
    leftColClassName: "md:w-2/3 lg:w-1/2",
  },

  sliderSectionData: {
    sliderData: [
      {
        id: 1,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "up",
      },
      {
        id: 2,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "down",
      },
      {
        id: 3,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "up",
      },
      {
        id: 4,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "down",
      },
      {
        id: 5,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "up",
      },
      {
        id: 6,
        title: "Aluminium",
        price: "2,400",
        currency: "USD",
        unit: "MT",
        trend: "down",
      },
    ],
  },
  commodityListData: {
    isCommonBtnText: true,
    buttonText: "View More details",
    IsContentAlternate: true,
    rows: [
      {
        id: 1,
        imageUrl: `${constantVariables.imageCommonUrl}inflation_forecasting.webp`,
        altText: "",
        content: {
          h2text: "Inflation Forecasting",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
      {
        id: 2,
        imageUrl: `${constantVariables.imageCommonUrl}impact_assessment_reports.webp`,
        altText: "",
        content: {
          h2text: "Impact Assessment Reports",
          paraText:
            "Leverage competitive intelligence to refine sourcing strategies, optimize costs, and stay ahead in procurement negotiations.",
        },
      },
    ],
  },
  marketWeServeData: {
    h2Text: "Markets we covered",
    paraText:
      "Gain valuable insights with our customizable reports, tailored to your industry needs and designed to drive informed business",
    carouselData: [
      {
        id: 1,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider06.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 2,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider07.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 3,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider08.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 4,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider09.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 5,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider10.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 6,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider01.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 7,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider02.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 8,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider03.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 9,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider04.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
      {
        id: 10,
        type: "card",
        imageUrl: `${constantVariables.carouselImageUrl}slider05.webp`,
        altText: "",
        text: constantVariables.carouselCommonText,
      },
    ],
  },
};
