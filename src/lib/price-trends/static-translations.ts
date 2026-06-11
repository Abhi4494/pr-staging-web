/**
 * Price-Trend-product language code and static-word type definitions.
 *
 * Mirrors src/lib/pcr/static-translations.ts and src/lib/mcr/static-translations.ts
 * exactly in shape — a small, type-only module so route-specific wrappers
 * (lang.ts) can use the correct shape without pulling in large translation
 * tables. The backend is the source of truth for the actual translated values;
 * these unions only describe the contract.
 *
 * Keys reconciled against the real `product/price-trend` API response
 * (2026-06-10). All keys returned by the EN call are listed here; the type
 * covers every surface on the page (HistoricalNav tabs, ProcurementDatabase,
 * DashboardInclusion, RelatedNews, etc.).
 */
export type PriceTrendsLangCode =
  | "EN"
  | "AR"
  | "BG"
  | "CS"
  | "DA"
  | "DE"
  | "EL"
  | "ES"
  | "ET"
  | "FI"
  | "FR"
  | "HE"
  | "HU"
  | "ID"
  | "IT"
  | "JA"
  | "KO"
  | "LT"
  | "LV"
  | "NB"
  | "NL"
  | "PL"
  | "RO"
  | "RU"
  | "SK"
  | "SL"
  | "SV"
  | "TH"
  | "TR"
  | "UK"
  | "VI"
  | "MS"
  | "ZH"
  | "ZH-HANS";

export type PriceTrendsStaticKey =
  // ── Banner / author chrome ───────────────────────────────────────────────
  | "login"
  | "written_by"
  | "read_full_bio"
  | "request_free_sample"
  // ── HistoricalNav tabs ───────────────────────────────────────────────────
  | "historicalPriceTrends"
  | "productOverview"
  | "methodology"
  | "scheduleADemo"
  | "otherReports"
  // ── ProcurementDatabase section ──────────────────────────────────────────
  | "why_procurement_database"
  | "extensive_commodity_price_database"
  | "track_prices_market_movements"
  | "reliable_price_forecasting"
  | "market_fluctuations_and_forecasts"
  | "data_driven_cost_procurement_optimization"
  | "procurement_cost_optimization_insights"
  | "global_coverage_regional_insights"
  | "regional_market_intelligence_access"
  | "commodity_market_intelligence"
  | "price_forecasts_market_outlooks"
  | "cost_procurement_optimization"
  | "global_regional_market_insights"
  // ── ProcurementBasement / DashboardInclusion section ────────────────────
  | "procurementResourceDatabase"
  | "procurementDatabaseDescription"
  | "dashboard_inclusions"
  | "products"
  | "regions"
  | "subscriptions"
  | "unlock_price_insights_now"
  | "unlock_full_access_message"
  | "subscribe_now"
  | "need_latest"
  | "prices"
  | "priceInsights"
  // ── Schedule Demo section ────────────────────────────────────────────────
  | "schedule_a_demo"
  | "schedule_a_demo_message"
  | "form_message"
  | "form_message_subtitle"
  | "still_need_help"
  | "still_have_any_questions"
  | "contact_us"
  // ── Product Detail / Regional coverage ──────────────────────────────────
  | "product_detail"
  | "regional_coverage"
  | "our_price_analysis_methodology"
  | "view_detail_methodology"
  | "view_more"
  // ── Product Detail spec-grid cell labels (ProductOverview) ───────────────
  | "chemical_formula"
  | "cas_number"
  | "molecular_weight"
  | "hs_code"
  // ── RelatedReports ───────────────────────────────────────────────────────
  | "other_related_reports"
  // ── FAQ ──────────────────────────────────────────────────────────────────
  | "frequently_asked_questions"
  // ── RelatedNews ──────────────────────────────────────────────────────────
  | "related_news"
  | "view_all"
  // ── Price Trend Dashboard inclusions ────────────────────────────────────
  | "price_trend_dashboard"
  | "whats_included"
  | "price_trends_diverse_portfolio"
  | "coverage_extendable"
  | "regular_price_tracking"
  | "news_policy_updates"
  | "short_term_and_long_term"
  | "supply_demand_dynamics"
  // ── Clients ──────────────────────────────────────────────────────────────
  | "our_clients"
  // ── Newsletter block ──────────────────────────────────────────────────────
  | "newsletter_section"
  | "newsletter_subscribe_text"
  | "enter_email_address"
  | "subscribe_button";
