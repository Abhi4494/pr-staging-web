// common types

export type UrlParams<T extends string = "slug"> = {
  params: Promise<{ [key in T]: string }>;
};

export type UrlSearchParams = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export type Children = React.ReactNode;
export type REF<T = unknown> = React.RefObject<T>;
export type SetState<T = unknown> = React.Dispatch<React.SetStateAction<T>>;

// If T is unknown, fallback to string; otherwise keep T

export type Nullable<T> = {
  [P in keyof T]: T[P] | null;
};

export type Fallback<T> = unknown extends T
  ? string
  : T extends Array<infer U>
    ? Array<Fallback<U>>
    : T;

export type OBJECT<T = unknown> = Record<string, Fallback<T>>;

export type LayoutProps = {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
};

export type OnChangeValue = (value: string) => void;

export type InputChangeEvent = React.ChangeEvent<HTMLInputElement>;
export type FormSubmitEvent = React.FormEvent;
export type FocusEvent = React.FocusEvent<HTMLInputElement, Element>;

export type ColPropsType = {
  xs?: number; // Column width for extra small screens
  sm?: number; // Column width for small screens
  md?: number; // Column width for medium screens
  lg?: number; // Column width for large screens
  xl?: number; // Column width for extra large screens
  className?: string; // Additional class names for the column
};

export type RowPropsType = {
  className?: string; // Additional class names for the row
};
export type SectionPropsType = {
  className?: string; // Additional class names for the section
  containerClassName?: string; // Additional class names for the container
};

export type BreadCrumbProps = {
  name: string; // Name of the breadcrumb
  href?: string; // Optional link for the breadcrumb
  isCurrent?: boolean; // Whether this breadcrumb is the current page
  separator?: React.ReactNode; // Optional separator for the breadcrumb
  classNames?: string; // Additional class names for the breadcrumb
};

export type NavLinks = {
  label: string;
  href?: string;
  /**
   * Optional per-nav-category icon rendered at the start of each dropdown item.
   * Shape matches every `lucide-react` icon (accepts `size` and `className`) so you can
   * pass a lucide icon directly, or any custom component with the same props.
   * When omitted, `HoverMenu` falls back to the default `ChevronsRight` icon.
   */
  icon?: React.ComponentType<{ size?: number; className?: string }>;
  menuItems: {
    label: string | React.ReactNode;
    link: string;
    value?: string;
    onClick?: (e: React.MouseEvent<HTMLLIElement, MouseEvent>) => void;
  }[];
};

export type ApiParams = Record<
  string,
  string | Date | string[] | number | null
>;
export type ApiBody = Record<string, string | Date | string[] | number | null>;

// types.ts
export type ProductDetailsData = {
  productName: string;
  scope: {
    manufacturingProcess: string;
    variableCost: string;
    rawMaterialSpec: string;
    fixedCost: string;
    landSiteCost: string;
    financialCost: string;
    otherCost: string;
  };
  meta: {
    currency: string;
    customizationScope: string;
    postSaleSupport: string;
    deliveryFormat: string;
  };
};

export type ManufacturingInfo = {
  rawMaterialIntro: string;
  processIntro: string;
  processes: {
    title: string;
    description: string;
  }[];
  productDescription: string;
};

// types.ts
export type Report = {
  id: string;
  title: string;
  description: string;
  imageUrl: string;
  details: string;
  price: {
    old: string;
    current: string;
  };
  tag: string;
};

//API types
export type SeoMetaDeta = {
  MetaTitle: string;
  MetaKeywords: string;
  MetaDescription: string;
  MetaTags: string | null;
  CanonicalUrl: string;
  BreadCrumb: string;
  IsFollow: number;
  IsIndex: number;
};

export type PCR_API_PRODUCT_TYPE = {
  ProductID: number;
  CategoryID: number;
  Name: string;
  Url: string;
  PCReportDescription: string | null;
  pcr_report_list: {
    PCReportID: number;
    Url: string;
    ShortName: string;
  }[];
};

export type API_PRODUCT_TYPE = {
  ProductID: number;
  CategoryID: number;
  Name: string;
  Url: string;
  PCReportDescription: string | null;
  pcr_report_list?: {
    PCReportID: number;
    Url: string;
    ShortName: string;
  }[];
};

export type Price_Trend_Product_TYPE = {
  id: number;
  name: string;
  link: string;
  industryId: number;
};

export type MCR_Report_Type = {
  ReportId: number;
  Title: string;
  Url: string;
  ShortTitle: string;
  ShortDescription: string;
  Image: string;
  ImageAltTag: null;
  price: string;
  discount_percent: string;
};

export type API_BLOG_TYPE = {
  BlogID: number;
  Title: string;
  Url: string;
  ShortDescription: string;
  PublishedDate: string;
  CardImage: string;
  BannerImage: string;
  categoryName?: string;
};

export type API_PCR_Reports_List_TYPE = {
  PCReportID: number;
  Name: string;
  ShortName: string;
  ShortDescription: string;
  Url: string;
  Quater: string;
  price: string;
  discount_percent: string;
  ClusterId: "1";
  StrikePrice: "0.00";
  category_data: { CategoryName: string; Url: string };
  country_data: { CountryName: string };
};

export type API_MCR_Reports_List_TYPE = {
  ReportId: number;
  Title: string;
  ShortTitle: string;
  ShortDescription: string;
  Url: string;
  Image: string;
  ImageAltTag: string;
  Quater: string;
  price: string;
  discount_percent: string;
};
export type API_Price_Trend_List_TYPE = {
  ProductID: number;
  CategoryID: number;
  SubCategoryID: number;
  Name: string;
  Url: string;
};

export type API_COUNTER_TYPE = {
  Subscriptions: number;
  happy_customers: number;
  total_countries: number;
  total_industries: number;
  total_mrr_reports: number;
  total_pcr_reports: number;
  total_products: number;
  total_pt_product: number;
  total_pcr_product: number;
};

export type API_COMMODITY_HOME_PAGE = {
  CommodityPriceDatabase: CommodityCategory[];
};

export type CommodityCategory = {
  category: {
    CategoryName: string;
    CategoryId: string;
  };
  ProductData: CommodityProduct[];
};

export type CommodityProduct = {
  ProductName: string;
  ProductUrl: string;
  Incoterm: string;
  Region: string | null;
  Unit: string;
  cal_value: string | null;
  price_length: number;
  cal_value_type: string;
  mom_cal_value: string | null;
  price_index: PriceIndex[];
};

export type PriceIndex = {
  ProductID: string;
  Unit: string;
  LocationID: string;
  NewPrice: number;
  Date: string;
  yr: string;
  mth: string;
  month_year: string;
};

export type Option = {
  id: number;
  label: string;
  value: string;
  displayLabel?: string;
  displayValue?: string;
};

export type AnyFunction = (...args: unknown[]) => unknown | void;

export type H1Text = string | null | undefined;
