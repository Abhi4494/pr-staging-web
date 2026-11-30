import { ApiBody, ApiParams, SeoMetaDeta } from "@/types";

export interface ApiResponse {
  data: ApiData;
}

export interface ApiData {
  cost_report: CostReportItem[];
  PriceTrends: PriceTrendItem[];
  Reports: ReportItem[];
  IndustryReports: IndustryReportItem[];
  NewsArticlesList: NewsArticleItem[];
}

/* ------------------- Individual Item Types ------------------- */

// cost_report & PriceTrends share the same shape
export interface CostReportItem {
  id: string;
  name: string;
  ProductID: string;
  Name: string;
  Url: string;
  // websearch API update: PriceTrends items now also return a `Heading` field
  // which we concatenate onto `Name` for display. Optional because `cost_report`
  // items (which reuse this shape) do not carry it.
  Heading?: string;
  // websearch API update (2026-08): each `cost_report` product now also embeds
  // its related PCR reports in `pcr_report_list` (null/empty when the product
  // has no published report) plus a `HeadingForProductionCost` display suffix
  // (e.g. "Production Cost Reports") concatenated onto `Name` for report-less
  // products. Optional because PriceTrends items (which reuse this shape) do
  // not carry them.
  HeadingForProductionCost?: string;
  pcr_report_list?: CostReportNestedReport[] | null;
}

// Shape of a single PCR report nested inside a `cost_report` product's
// `pcr_report_list` (websearch API update 2026-08). Mirrors `ReportItem`
// minus the flat-list `id`/`name`/`PCReportID`-top-level conveniences.
export interface CostReportNestedReport {
  PCReportID: string;
  Name: string;
  ShortName: string;
  Url: string;
  clusterId?: string | null;
  Quater?: string | null;
}

export type PriceTrendItem = CostReportItem;

// Reports have a slightly different structure
export interface ReportItem {
  id: string;
  name: string;
  PCReportID: string;
  Name: string;
  ShortName: string;
  Url: string;
}

// IndustryReports have Title and ShortTitle instead
export interface IndustryReportItem {
  id: string;
  name: string;
  ReportId: string;
  Title: string;
  Url: string;
  ShortTitle: string;
}

// NewsArticlesList
export interface NewsArticleItem {
  id: string;
  name: string;
  ArticleID: string;
  Title: string;
  Url: string;
}

/* Generic search result item: same shape, different data arrays */
export type WebSearchResult<T> = {
  id: number;
  title: string;
  // Each item may optionally carry its own `prefix` overriding the
  // section-level `prefix` below — needed by the merged "Production Cost
  // Reports" section (websearch API update 2026-08) where report rows link to
  // /cost-analysis but report-less product rows link to
  // /production-cost-report-store.
  data: (T & { prefix?: string })[]; // array of specific item type
  prefix: string;
};

// Flattened row for the merged "Production Cost Reports" section: either a
// nested PCR report or a report-less product, normalised to id/name/Url and
// stamped with its own link `prefix` (websearch API update 2026-08).
export type PCRMergedSearchItem = (CostReportItem | CostReportNestedReport) & {
  id: string;
  name: string;
  prefix: string;
};

/* Top-level WebSearch shape */
export type WebSearch = {
  result: Array<
    | WebSearchResult<CostReportItem>
    | WebSearchResult<ReportItem>
    | WebSearchResult<PCRMergedSearchItem>
    | WebSearchResult<PriceTrendItem>
    | WebSearchResult<IndustryReportItem>
    | WebSearchResult<NewsArticleItem>
  >;
};

export interface NewsArticle {
  ArticleID: string; // The article ID (string type)
  Title: string; // The title of the article (string type)
  ArticleType: string; // Type of article (e.g., "Article", "News") (string type)
  Url: string; // The URL slug for the article (string type)
  ShortDescription: string; // A brief description of the article (string type)
  CardImage: string; // URL to the image for the card (string type)
  BannerImage: string; // URL to the banner image (string type)
  PublishedDate: string; // The date the article was published (string type)
  categoryName?: string; // The Category to which news belong
}

export interface Category {
  CategoryName: string;
  Url: string;
}

export interface Article {
  ArticleID: string;
  CategoryID: string;
  SubCategoryID: string;
  SubSubCategoryID: string;
  ProductID: string;
  ArticleType: number;
  Title: string;
  Url: string;
  ShortDescription: string;
  Description: string;
  CardImage: string;
  BannerImage: string;
  AddedBy: string;
  Source: string;
  PublishedDate: string;
  ModifiedDate?: string;
  Status: number;
  IsActive: boolean;
  IsVisibleOnWebsite: boolean;
  CanonicalUrl: string;
  BreadCrumb: string;
  MetaTags: string;
  MetaKeywords: string;
  MetaDescription: string;
  MetaTitle: string;
  IsFollow: boolean;
  IsIndex: boolean;
  IsValid: boolean;
  OrgID: number;
  CardAltTag: string;
  BannerAltTag: string;
  category: Category;
  relatedNewsArticles: NewsArticle[];
  recentNewsArticles: NewsArticle[];
  // jsonDateModified (2026-07-22): OPTIONAL dedicated API field used ONLY to
  // drive the JSON-LD `dateModified` on the news article page. Not yet returned
  // by prod (backend ships it later); absent → schema omits dateModified.
  jsonDateModified?: string;
}

export interface RelatedBlog {
  BlogID: string;
  Title: string;
  Url: string;
  ShortDescription: string;
  CardImage: string;
  BannerImage: string;
  PublishedDate: string;
}

export interface Blog {
  BlogID: string;
  CategoryID: string;
  SubCategoryID: string;
  SubSubCategoryID: string;
  ProductID: string;
  BlogTitle: string;
  BlogUrl: string;
  ShortDescription: string;
  Description: string; // You might want to use a type like 'string' or 'TrustedHtml' if you expect it to contain HTML content.
  CardImage: string;
  BannerImage: string;
  AddedBy: string;
  PublishedDate: string;
  BlogStatus: number;
  IsActive: boolean;
  IsVisibleOnWebsite: boolean;
  CanonicalUrl: string;
  BreadCrumb: string;
  MetaTags: string;
  MetaKeywords: string;
  MetaDescription: string;
  MetaTitle: string;
  IsFollow: boolean;
  IsIndex: boolean;
  IsValid: boolean;
  OrgID: number;
  BannerAltTag: string;
  CardAltTag: string;
  category: Category;
  relatedBlogs: RelatedBlog[];
  ModifiedDate?: string;
  // jsonDateModified (2026-07-22): OPTIONAL dedicated API field used ONLY to
  // drive the JSON-LD `dateModified` on the blog page. Not yet returned by prod
  // (backend ships it later); absent → schema omits dateModified.
  jsonDateModified?: string;
}

export interface PressRelease {
  PRId: number;
  Title: string;
  Url: string;
  ShortDescription: string;
  Image: string;
  PublishedDate: string; // You could also use Date if you parse the string
}

export interface Category {
  CategoryId: string;
  CategoryName: string;
  ShortDescription?: string;
  Url: string;
  CategoryIcon: string;
  CategoryImage: string;
  productCount: number;
  PricetrendproductCount: number;
  mrrReportCount: number;
}

export interface PressReleaseDetailReport {
  PRId: string;
  Title: string;
  Url: string;
  ShortDescription: string;
  Description: string | TrustedHTML;
  PublishedDate: string;
  Image: string;
  status: number;
  IsActive: boolean;
  MetaTitle: string;
  MetaKeywords: string;
  MetaDescription: string;
  MetaTags: string;
  CanonicalUrl: string;
  BreadCrumb: string;
  IsFollow: boolean;
  IsIndex: boolean;
  IsValid: boolean;
  OrgID: number;
  similar_press_releases: PressRelease[];
}

export interface API_Job_Listing {
  CareerID: string;
  Name: string;
  Description: string;
  work_mode: string;
  job_department: string;
  job_role: string;
  location: string;
  job_department_id: string;
  job_role_id: string;
  location_id: string;
}
export interface API_Job_Roles {
  id: string;
  role_name: string;
}

export interface API_Job_Locations {
  id: string;
  location_name: string;
}

export interface API_Job_Departments {
  id: string;
  department_name: string;
}

export interface API_FAQs {
  PCRFaqId: string;
  FaqHeading: string;
  FaqContent: string;
}

// `product_faqs` on the price-trend product-detail response
// (/api/v1/product/price-trend). Confirmed live shape (sample payload):
//   { "id": "1", "faq_heading": "...", "faq_content": "..." }
// Keys are snake_case and `id` is a STRING-encoded number ("1", "10").
// Every field is left optional + id widened to string|number because the
// backend is CMS-driven: rows can be half-filled and the numeric vs string
// id form is not contractually guaranteed. Coerce, don't trust, at the use
// site (see ProductFaqs.tsx).
export interface API_ProductFaqs {
  id?: string | number;
  faq_heading?: string;
  faq_content?: string;
}

export interface API_Category {
  CategoryId: string;
  CategoryName: string;
  Url: string;
  Description: string;
  CategoryImage: string;
  CategoryIcon: string;
  CanonicalUrl: string;
  BreadCrumb: string;
  MetaTags: string;
  MetaKeywords: string;
  MetaDescription: string;
  IsFollow: boolean;
  IsIndex: boolean;
  sub_categories: SubCategory[];
  marmanufacturing_plant_project_report: ManufacturingPlantProjectReport[];
  price_trend_product_list: PriceTrendProduct[];
  production_cost_report: ProductionCostReport[];
  category_report: CategoryReport[];
  forecasting_report: ForecastingReport[];
  PriceIsFollow: boolean;
  PriceIsIndex: boolean;
  PriceMetaTitle: string | null;
  PriceMetaKeywords: string | null;
  PriceCanonicalUrl: string | null;
  PriceBreadCrumb: string | null;
  PriceMetaDescription: string | null;
  PriceMetaTags: string | null;
  MfgIsFollow: boolean;
  MfgIsIndex: boolean;
  MfgMetaTitle: string | null;
  MfgMetaKeywords: string | null;
  MfgCanonicalUrl: string | null;
  MfgBreadCrumb: string | null;
  MfgMetaDescription: string | null;
  MfgMetaTags: string | null;
  PcrIsFollow: boolean;
  PcrIsIndex: boolean;
  PcrMetaTitle: string | null;
  PcrMetaKeywords: string | null;
  PcrCanonicalUrl: string | null;
  PcrBreadCrumb: string | null;
  PcrMetaDescription: string | null;
  PcrMetaTags: string | null;
}

export interface SubCategory {
  CategoryId: string;
  CategoryName: string;
  Url: string;
}

export interface ManufacturingPlantProjectReport {
  ReportId: string;
  Title: string;
  Url: string;
  ShortTitle: string;
  ShortDescription: string;
  Image: string;
  ImageAltTag: string;
}

export interface PriceTrendProduct {
  ProductID: string;
  Name: string;
  Url: string;
}

export interface ProductionCostReport {
  PCReportID: string;
  Name: string;
  ShortName: string;
  Url: string;
}

export interface CategoryReport {
  // Add fields when data becomes available
  // Right now using same fields as ManufacturingPlantProjectReport
  ReportId: string;
  Title: string;
  Url: string;
  ShortTitle: string;
  ShortDescription: string;
  Image: string;
  ImageAltTag: string;
}

export interface ForecastingReport {
  // Add fields when data becomes available
  // Right now using same fields as ManufacturingPlantProjectReport
  ReportId: string;
  Title: string;
  Url: string;
  ShortTitle: string;
  ShortDescription: string;
  Image: string;
  ImageAltTag: string;
}

export interface API_Req_Params {
  body?: ApiBody;
  params?: ApiParams;
  signal?: AbortSignal;
}

export interface Career_Opportunity {
  CareerID: string;
  Name: string;
  Description: string;
  work_mode: string;
  job_department: string;
  job_department_id: number;
  job_role: string;
  job_role_id: number;
  location: string;
  location_id: number;
}

export interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export interface SubFeature {
  id: string;
  title: string;
  is_assigned: boolean;
  mrr_key_sub_childfeatures?: SubFeature[];
}

export interface PlanRule {
  id: string;
  title: string;
  is_assigned: boolean;
  mrr_key_subfeatures: SubFeature[];
}

export interface CommonPricingPlan {
  mappingId: string;
  LicenseId: string;
  ClusterId: string;
  ClusterPrice: number;
  StrikePrice: number;
  DiscountPercent: number;
  Name: string;
  Description: string; // HTML content or plain text
  TermAndConditions?: string | null;
  plan_rule: PlanRule[];
}

export interface BuyMrrReport {
  ReportId: string;
  Title: string;
  ShortTitle: string;
  Url: string;
  Image: string;
  ImageAltTag: string;
  ClusterId: string;
}

export interface BuyPcrProduct {
  ProductID: string;
  Name: string;
  Url: string;
}

export interface BuyPcrReport {
  PCReportID: string;
  Name: string;
  ShortName: string;
  ShortDescription: string;
  Url: string;
  ClusterId: string;
}

export interface UserLicenseData {
  id: string;
  name: string;
  no_of_user: number | "Unlimited";
  price: number;
}

export interface PCRSubFeature {
  AddOnSubCategoryID: string;
  Title: string;
  is_assigned: boolean;
  pcr_key_sub_childfeatures?: PCRSubFeature[];
}

export interface PCRPlanRule {
  AddOnCategoryID: string;
  AddOnCategoryTitle: string;
  is_assigned: boolean;
  addon_subcategories: PCRSubFeature[];
}

export interface PCRPricingPlan {
  mappingId: string;
  LicenseId: string;
  ClusterId: string;
  ClusterPrice: number;
  StrikePrice: number;
  DiscountPercent: number;
  Name: string;
  Description: string; // HTML content or plain text
  TermAndConditions?: string | null;
  plan_rule: PCRPlanRule[];
}

export interface HashTagList {
  id: number;
  TagName: string;
  TagUrl: string;
  count: number;
}

export interface HashTagNewsShortDetail {
  id: number;
  name: string;
  breadcrumb: string;
  url: string;
  description: string;
  totalArticles: number;
}

export interface HashTagArticle {
  ArticleID: string;
  Title: string;
  ArticleType: string;
  Url: string;
  ShortDescription: string;
  CardImage: string;
  BannerImage: string;
  PublishedDate: string;
}

export interface HashTagNewsDetail {
  id: number;
  TagName: string;
  IsFollow: boolean;
  IsIndex: boolean;
  CreatedBy: string;
  MetaTitle: string;
  MetaDescription: string;
  MetaKeywords: string;
  MetaTags: string | null;
  CanonicalUrl: string;
  BreadCrumb: string;
  TagUrl: string;
  MetaScripts: string | null;
  ShortDescription: string;
  tag_articles: HashTagArticle[];
}

export interface HashTagBlogShortDetail {
  id: number;
  name: string;
  breadcrumb: string;
  url: string;
  description: string;
  totalBlogs: number;
}

export interface HashTagBlog {
  BlogID: number;
  Title: string;
  Url: string;
  ShortDescription: string;
  CardImage: string;
  BannerImage: string;
  PublishedDate: string;
}

export interface HashTagBlogsDetail {
  id: number;
  TagName: string;
  IsFollow: boolean;
  IsIndex: boolean;
  CreatedBy: string;
  MetaTitle: string;
  MetaDescription: string;
  MetaKeywords: string;
  MetaTags: string | null;
  CanonicalUrl: string;
  BreadCrumb: string;
  TagUrl: string;
  MetaScripts: string | null;
  ShortDescription: string;
  tag_articles: HashTagArticle[];
}

export interface H1Text {
  h1Text?: string | null;
}
export interface StaticPageData {
  h1Text?: string | null;
  breadCrumb?: string | null;
}

export interface PCRCategory {
  CategoryName: string;
}

export interface PCRCountryData {
  CountryName: string;
}

export interface PostPCRProductDetail {
  id: string; // ProductID
  name: string; // Name
  titleSuffix: string; // HeadingForProductionCost
  industry: string; // CategoryID
  category: PCRCategory; // category object
  url: string; // Url

  productOverview: TrustedHTML | string; // PCReportDescription
  reportDetails: TrustedHTML | string; // TableData
  keyQuestions: TrustedHTML | string; // KeyQuestion

  seoData: SeoMetaDeta; // pcr_seo_data
  reportList: Record<string, unknown>[]; // pcr_report_list
  pricingDetails: PCRPricingPlan[]; // price_section
}

export interface NewsLetterMonth {
  name: string;
  value: string;
}

export interface NewsLetterYear {
  name: string;
}

export interface NewsLetterFilterResponse {
  months: NewsLetterMonth[];
  years: NewsLetterYear[];
}

export interface NewsLetterSearchValue {
  search_text: string;
  commodity_type: string;
}

export interface NewsletterItem {
  id: string;
  title: string;
  commodity_type: string;
  slug: string;
  description: string | null;
  date: string;
  week: string;
  thumbnail_img: string;
}

export interface CommodityNewsletterResponse {
  statusCode: number;
  message: string;
  search_value: NewsLetterSearchValue;
  page: number;
  limit: number;
  totalItems: number;
  totalPages: number;
  data: NewsletterItem[];
}

export interface CommodityNewsletterImage {
  image_path: string;
}

export interface CommodityNewsletterDetail {
  id: string;
  title: string;
  slug: string;
  description: string | null;
  date: string;
  week: string;

  category_id: string | null;
  subcategory_id: string | null;

  linkedin_url: string;

  thumbnail_img: string;
  pdf: string;

  commodity_type: number;

  IsActive: boolean;
  IsVisibleOnWebsite: boolean;
  IsFollow: boolean;
  IsIndex: boolean;
  IsValid: boolean;
  Status: boolean;

  MetaTitle: string;
  MetaDescription: string;
  MetaKeywords: string;
  CanonicalUrl: string;
  BreadCrumb: string;
  MetaTags: string | null;
  MetaScripts: string | null;

  commodity_newsletter_images: CommodityNewsletterImage[];
}