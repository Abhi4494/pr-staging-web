import { Category } from "@/interfaces";
import { fetchCategories } from "@/lib/common/api";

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
      "A dedicated hub for commodity price trends, macro drivers, and disruption alerts across energy, chemicals, Agri, metals, and packaging. Equip procurement teams with timely, research-backed signals to plan spend, hedge exposure, and negotiate from a position of strength.",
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
        altText: "Inflation forecasting model for commodity price trends and procurement planning",
        content: {
          h2text: "Inflation Forecasting",
          paraText:
            "Use forward-looking indices and scenarios to plan budgets, time contracts, and protect margins in volatile markets.",
        },
      },
      {
        id: 2,
        imageUrl: `${constantVariables.imageCommonUrl}impact_assessment_reports.webp`,
        altText: "Impact assessment reports for commodity risk, cost trends, and procurement strategy",
        content: {
          h2text: "Impact Assessment Reports",
          paraText:
            "Use scenario-based impact reports to stress test budgets, reprioritize sourcing plans, and brief stakeholders with clear, data-backed actions.",
        },
      },
    ],
  },
  marketWeServeData: {
    h2Text: "Markets we covered",
    paraText:
      "Gain commodity intelligence across agriculture, food, chemicals, energy, metals, packaging, and other core industrial markets.",
    carouselData: ((await fetchCategories()).data as Category[]).map(
      (category) => {
        return {
          id: Number(category.CategoryId),
          type: "card",
          imageUrl: category.CategoryImage,
          altText: category.CategoryName,
          text: category.CategoryName,
        };
      }
    ),
    // carouselData: [
    //   {
    //     id: 1,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider06.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 2,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider07.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 3,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider08.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 4,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider09.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 5,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider10.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 6,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider01.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 7,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider02.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 8,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider03.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 9,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider04.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    //   {
    //     id: 10,
    //     type: "card",
    //     imageUrl: `${constantVariables.carouselImageUrl}slider05.webp`,
    //     altText: "",
    //     text: constantVariables.carouselCommonText,
    //   },
    // ],
  },
};
