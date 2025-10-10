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
  name: string;
  ProductID: string;
  Name: string;
  Url: string;
}

export type PriceTrendItem = CostReportItem;

// Reports have a slightly different structure
export interface ReportItem {
  name: string;
  PCReportID: string;
  Name: string;
  ShortName: string;
  Url: string;
}

// IndustryReports have Title and ShortTitle instead
export interface IndustryReportItem {
  name: string;
  ReportId: string;
  Title: string;
  Url: string;
  ShortTitle: string;
}

// NewsArticlesList
export interface NewsArticleItem {
  name: string;
  ArticleID: string;
  Title: string;
  Url: string;
}

/* Generic search result item: same shape, different data arrays */
export type WebSearchResult<T> = {
  id: number;
  title: string;
  data: T[]; // array of specific item type
  prefix: string;
};

/* Top-level WebSearch shape */
export type WebSearch = {
  result: Array<
    | WebSearchResult<CostReportItem>
    | WebSearchResult<ReportItem>
    | WebSearchResult<PriceTrendItem>
    | WebSearchResult<IndustryReportItem>
    | WebSearchResult<NewsArticleItem>
  >;
};
