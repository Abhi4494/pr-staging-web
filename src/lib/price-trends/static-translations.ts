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
  | "download_price_sample" // 2026-12-15: no-price hero banner (not on the API yet -> English fallback)
  | "ask_an_analyst" // 2026-12-15: same
  | "browse_all_commodities" // 2026-12-16: hero footer row (no-price banner); API key expected, English fallback until then
  | "share" // 2026-12-16: hero footer "Share:" label; same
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
  | "subscribe_button"
  // ── /pricerequest sub-page (2026-08-19) ──────────────────────────────────
  // Added after confirming against the LIVE `product/price-trend` response for
  // 1-3-butadiene-price-trends (EN + ES both return all 10, translated). The
  // backend had already shipped these keys; the union simply never listed them,
  // so the pricerequest sub-page rendered hardcoded English on localized routes.
  // Consumed by SubscribeForm.tsx (the 4 "what you'll unlock" bullets) and
  // SubscribeBenefits.tsx (the 3 benefit cards).
  //
  // The EN copy currently returned by the API is a REWORDED variant of the
  // hardcoded strings. Per the 2026-08-19 decision the backend will realign the
  // EN values to the existing on-page copy, so the components below keep the
  // current hardcoded strings as fallbacks and the EN route deliberately does
  // NOT pass staticWords — English output is byte-identical to before.
  // SubscribeForm feature bullets
  | "real_time_historical_price_charts"
  | "region_grade_currency_coverage"
  | "daily_updates_forecast_trendlines"
  | "direct_support_procurement_analysts"
  // SubscribeBenefits cards (heading + body per card)
  | "assistance_from_experts"
  | "one_stop_procurement_solution"
  | "client_satisfaction"
  | "customized_procurement_support"
  | "assured_quality"
  | "assured_quality_description"
  // ── /pricerequest chrome (2026-08-19) ────────────────────────────────────
  // The user supplied these as the payload the backend "will add" — but by the
  // time the wiring was verified the API was ALREADY returning all four, so
  // `static_words` went from 77 keys to 81. Confirmed live on
  // 1-3-butadiene-price-trends:
  //   EN → "Product" / "Read More" / "Request Form" / "Send Message"
  //        (identical to the strings that were hardcoded here — so the EN page
  //         is unaffected either way)
  //   ES → "Producto" / "Leer Más" / "Formulario de Solicitud" / "Enviar Mensaje"
  // Consumed as:
  //   product      → SubscribeBanner <h1>
  //   request_form → SubscribeBanner current breadcrumb (set in SubscribeContainer)
  //   read_more    → SubscribeForm "Read More" link
  //   send_message → SubscribeForm submit button label
  // Each read keeps a `|| "<original English>"` fallback, so a language whose
  // translation has not been published yet degrades to English instead of
  // rendering an empty heading/button.
  // NOTE: the "Home" breadcrumb + the form's field labels/placeholders/captcha
  // label are still un-keyed — they need their own backend keys.
  | "product"
  | "read_more"
  | "request_form"
  | "send_message"
  // ── RC v6 (new design, is_ui_b=1) keys — added 2026-12-01 from the backend file
  // `pt-product-static.js` (165 keys = 81 old + 84 new). The API returns them in `static_words` next to the old
  // keys; the v6 components read them through `tr()` (src/lib/rc/tr.ts) with the English string as fallback.
  | "last_updated"
  | "author"
  | "access_your_free_soda_ash_price_sample"
  | "secure_reply_within_a_few_minutes_no_spam_by_submitting_you_agree_to_be_contacted"
  | "unlock_price_forecast"
  | "unlock_price"
  | "analyst_reviewed_commentary"
  | "quarterly_trend_updates"
  | "regional_and_incoterm_based_pricing"
  | "dashboard_access_for_subscribers"
  | "on_this_page"
  | "price_snapshot"
  | "regional_price_updates"
  | "price_drivers_and_market_impact"
  | "dashboard_access"
  | "market_overview"
  | "product_overview"
  | "faq"
  | "about_the_author"
  | "why_procurement_resource"
  | "related_commodities"
  | "methodology_and_disclaimer"
  | "get_free_sample"
  | "registration"
  | "price_index"
  | "latest"
  | "latest_prices_forecast"
  | "update_from_analysts"
  | "request_latest_prices"
  | "regional"
  | "price_trend_analysis"
  | "price_trend_analysis_description"
  | "historical"
  | "explore_historical"
  | "historical_description"
  | "need_specific_region_prices"
  | "regional_assessments_historical_data"
  | "request_price_data"
  | "driver_wise_impact_question"
  | "full_report_driver_forecast"
  | "get_driver_analysis"
  | "explore_price_trend_dashboard_free_trial"
  | "subscriber_login_register"
  | "unlock_market_intelligence"
  | "planning_soda_ash_purchases"
  | "analyst_contract_sourcing_options"
  | "discuss_my_requirement"
  | "request_full_supplier_list"
  | "price_trend_faq"
  | "why_us"
  | "decision_ready_intelligence"
  | "price_trends_tracked"
  | "production_cost_reports"
  | "plant_project_reports"
  | "global_regional_coverage"
  | "regional_price_trend_coverage"
  | "analyst_backed_insights"
  | "trend_drivers_and_outlooks"
  | "supplier_database"
  | "supplier_search_support"
  | "customizable_supported"
  | "tailored_reports_analyst_support"
  | "talk_to_an_analyst"
  | "see_our_methodology"
  | "trusted_by_leading_companies"
  | "explore_other_commodities"
  | "market_news"
  | "transparency"
  | "methodology_disclaimer"
  | "how_we_collect_data"
  | "data_collection_description"
  | "how_we_forecast"
  | "forecast_methodology_description"
  | "disclaimer"
  | "disclaimer_description"
  | "read_full_methodology"
  | "request_a_callback"
  | "quick_form_reach_out"
  | "dont_buy_blind_get_numbers_first"
  | "region_wise_prices_forecast_insight"
  | "free_sample_data_on_request"
  | "tailored_to_region_and_requirement"
  | "analyst_support_after_delivery"
  | "details_used_only_to_respond"
  // 2026-12-24: keys the RC popup/forms READ but the RC API does not send yet (same names MCR/PCR already receive) -> English fallback until the backend adds them
  | "send_request"
  | "request_callback"
  | "your_data_is_secure_and_never_sold_or"
  // ── split keys (2026-12-01): text BEFORE / AFTER the product name, sent separately (replace the two "soda_ash" keys)
  | "access_your_free"
  | "price_sample"
  | "planning"
  | "purchases"
  // ── added 2026-12-03 (backend): month names + remaining v6 strings. Samples: dummy/api-samples/2026-12-03/
  | "price_analysis_description"
  | "historical_price_movements_description"
  | "regional_coverage_of_prices"
  | "dont_buy"
  | "blind_get_numbers_first"
  | "get_region_wise_prices_forecast_insight"
  | "and"
  | "demo_data"
  | "month"
  | "index"
  | "vs_oct"
  | "q4_opening_month"
  | "january"
  | "february"
  | "march"
  | "april"
  | "may"
  | "june"
  | "july"
  | "august"
  | "september"
  | "october"
  | "november"
  | "december"
  // ── added 2026-12-04 (backend): dashboard card, regional coverage, final CTA split, request sample, brand name (procurement_resource intentionally NOT wired: brand name, same in all languages)
  | "historical_price_trends_forecast"
  | "track_pricing_with_forecasts"
  | "regional_coverage_of"
  | "procurement_resource"
  | "request_sample"
  | "get_region_wise"
  | "prices_forecast_analyst_insight"
  // ── added 2026-12-04 (backend, 2nd drop): split of explore_price_trend_dashboard_free_trial (that key was removed from the API)
  | "explore_price_trend_dashboard_with_a"
  | "free_trial";
