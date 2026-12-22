import { ApiBody, ApiParams } from "@/types";
import { withLanguageCode } from "@/lib/localization/api";
import type { PCRLangCode } from "./static-translations";
import prLocalClientApi from "../axios/prLocalClientApi";
import { isTransientApiError } from "@/utils/apiErrorClassification";

export async function fetchProducts(params: Record<string, string | number>) {
  try {
    const response = await prLocalClientApi.get(`master/products`, {
      params: {
        ...params,
      },
    });
    return response.data;
  } catch (err) {
    console.error("Error fetching Products: ", err);
    return null;
  }
}

export async function fetchIndustries() {
  try {
    const response = await prLocalClientApi.get(`master/industries`);
    return response.data;
  } catch (err) {
    console.error("Error fetching Industries: ", err);
    return null;
  }
}

export async function fetchPostProductsDetail(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>,
  // Localized PCR-product setup (2026-06-10 — lang-conversion wired live).
  // Optional 3rd arg — when a non-EN code is passed, `withLanguageCode` merges
  // `language_code` into the body; for EN / undefined the body is returned
  // BYTE-IDENTICAL, so every existing EN caller
  // (production-cost-report-store/[slug]) is a no-op. The localized API is live
  // for products that have a translated payload (probe: slug "ammonia" returns
  // ES content); products without one still return the EN shape with no
  // language_versions / static_words, so both fields are defended below.
  langCode?: PCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      `product/production-cost-report`,
      withLanguageCode(body as ApiBody | undefined, langCode),
      {
        params: {
          ...params,
        },
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }
    const { data } = response.data;
    const {
      ProductID: id,
      HeadingForProductionCost: titleSuffix,
      Name: name,
      CategoryID: industry,
      category,
      Url: url,
      PCReportDescription: productOverview,
      TableData: reportDetails,
      KeyQuestion: keyQuestions,
      pcr_seo_data: seoData,
      pcr_report_list: reportList,
      price_section: pricingDetails,
      CreatedDate,
      // jsonDateModified (2026-07-22): dedicated API field (camelCase) that
      // drives the JSON-LD schema `dateModified` on this PCR-product page —
      // and nothing else. MUST be pulled out of the raw `data` here: this
      // function whitelist-rebuilds its return object (below), so any field not
      // explicitly destructured + re-returned is silently dropped before the
      // layout ever sees it. That's exactly why dateModified wasn't rendering
      // here while it worked on /reports + /resource-center (whose fetchers
      // return the raw response verbatim). Sibling of CreatedDate — same raw
      // object, same camelCase confirmed backend contract. Absent on prod until
      // the backend ships it → carried as undefined → schema omits the key.
      jsonDateModified,
      // "Last Updated" banner line (user spec 2026-05-18, PCR product
      // pass). `product/production-cost-report` returns `ModifiedDate`
      // as a pre-formatted human string (probe: "August, 2024") — same
      // shape/contract as the MCR + cost-analysis `ModifiedDate`.
      // Surfaced now so the line shows on this route even before the
      // author API is wired here (WrittenBySection renders the line
      // standalone when `authors` is null/empty).
      ModifiedDate,
      // `product_faqs` (2026-05-19 — PCR product pass). Backend shipped the
      // structured FAQ accordion data on `product/production-cost-report`
      // (confirmed live for slug "plasterboard-liner"; older deployments
      // omit the field, so this is field-optional and array-defended). Same
      // {id, faq_heading, faq_content} shape as the MCR `report_faqs`,
      // cost-analysis `report_faqs`, and price-trend `product_faqs` — so it
      // reuses the existing <ProductFaqs/> accordion verbatim. Edge cases
      // (missing, null, non-array, empty, missing fields, HTML body) are
      // collapsed via the Array.isArray guard here + the component's
      // internal filtering, so downstream is never undefined.
      product_faqs: productFaqs,
      // Localized PCR-product setup (2026-06-10). These two fields ship on
      // `product/production-cost-report` ONLY for localized requests (non-EN
      // `language_code` in the body) AND only for products with a translated
      // payload — same contract as the MCR report-details + cost-analysis
      // report-summary payloads. Absent on EN requests and on untranslated
      // products, so both are defended below (→ null) and downstream is never
      // undefined. `language_versions` feeds buildProductHreflangAlternates();
      // `static_words` feeds asStaticWords() in the localized layout.
      language_versions: languageVersions,
      static_words: staticWords,
      // 2026-12-22 (PCR v6 design switch): API flag that picks the new design for this product. Same field + semantics as MCR / RC
      // (1 = new design). Must be destructured AND returned here because this function whitelist-rebuilds its result. See note 1 at the bottom.
      is_pcr_ui_b,
      // 2026-12-22: top-level CategoryID of the product, used to pick same-category "Explore Other Production Cost Reports" (src/lib/pcr/related.ts)
      CategoryID: categoryId,
    } = data;

    return {
      id,
      name,
      titleSuffix,
      is_pcr_ui_b,
      categoryId,
      industry,
      category,
      url,
      productOverview,
      reportDetails,
      keyQuestions,
      seoData,
      reportList,
      pricingDetails,
      CreatedDate,
      // jsonDateModified (2026-07-22): carried verbatim to the TOP LEVEL of the
      // return object because the PCR-product layout reads
      // `typedResp.jsonDateModified` (typedResp = this whole object). Sibling of
      // CreatedDate. undefined when the backend hasn't shipped it → the layout's
      // `|| ""` + the schema's truthy guard omit dateModified.
      jsonDateModified,
      // Carried verbatim (defended) for the localized PCR-product route. EN /
      // non-localized callers ignore these; they exist so the localized layout
      // can build hreflang alternates + resolve static words without a second
      // fetch. Defaults keep the shape stable for existing EN consumers.
      languageVersions: Array.isArray(languageVersions)
        ? languageVersions
        : null,
      staticWords:
        typeof staticWords === "object" && staticWords !== null
          ? staticWords
          : null,
      // Forwarded verbatim (no re-parsing). Falsy/missing → "" so
      // <WrittenBySection> drops the line entirely (no shell, CLS-safe).
      lastUpdated: ModifiedDate || "",
      // Defensive [] fallback so the PCR product layout / PCRPageContainer
      // never sees `undefined` or a non-array (e.g. backend returns null
      // for products with no FAQs). With []`<ProductFaqs/>` returns null
      // and the section disappears — no shell, no CLS.
      productFaqs: Array.isArray(productFaqs) ? productFaqs : [],
    };
  } catch (err) {
    // log server-side (optional)
    console.error("fetchPostProductsDetail failed:", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the layout's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load PCR product details.");
    }
    return null;
  }
}

export async function fetchPostProductReportSummary(
  body?: Record<string, string | number | boolean>,
  params?: Record<string, string | number>,
  langCode?: PCRLangCode,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/report-summary`,
      withLanguageCode(body as ApiBody | undefined, langCode),
      {
        params: {
          ...params,
        },
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data } = response.data;

    const {
      PCReportID: id,
      ClusterId: cid,
      CategoryID: Industry,
      CountryID: countryId,
      Quater: quarter,
      Name: name,
      ShortName: shortName,
      ShortDescription: shortDescription,
      Description: description,
      Url: url,
      MetaTitle,
      MetaDescription,
      MetaKeywords,
      MetaTags,
      CanonicalUrl,
      BreadCrumb: breadcrumb,
      IsFollow,
      IsIndex,
      country_data: country,
      category_data: category,
      CreatedDate,
      // jsonDateModified (2026-07-22): dedicated API field (camelCase) driving
      // the JSON-LD schema `dateModified` on the cost-analysis page — and
      // nothing else. MUST be destructured here because this function
      // whitelist-rebuilds its return (below); an un-picked field is dropped
      // before the layout sees it (root cause of dateModified not rendering on
      // cost-analysis while it worked on /reports + /resource-center, whose
      // fetchers pass the raw response through). Carried into `reportDetail`
      // below (where the layout reads it). Absent on prod until backend ships
      // → carried as undefined → schema omits the key.
      jsonDateModified,
      // "Last Updated" banner line (user spec 2026-05-18, PCR pass).
      // `report/pcr/report-summary` returns `ModifiedDate` as a
      // pre-formatted human string (probe: "January, 2025") — same
      // shape/contract as the MCR report-details `ModifiedDate`. Carried
      // verbatim (no re-parsing) and surfaced via reportDetail below.
      ModifiedDate,
      // `report_faqs` on report/pcr/report-summary — the cost-analysis
      // analog of MCR's `report_faqs` / price-trend's `product_faqs`.
      // Same CMS feature + (presumed) same {id, faq_heading, faq_content}
      // shape; currently empty for every report (backend not yet
      // populated). Default to [] here so downstream is never undefined.
      report_faqs: reportFaqs,
      language_versions: languageVersions,
      static_words: staticWords,
    } = data;

    return {
      reportDetail: {
        id,
        cid,
        Industry,
        countryId,
        quarter,
        name,
        shortName,
        shortDescription,
        breadcrumb,
        description,
        url,
        country,
        category,
        CreatedDate,
        // jsonDateModified (2026-07-22): carried INSIDE reportDetail because the
        // cost-analysis layout reads `reportDetail.jsonDateModified` (sibling of
        // CreatedDate here). undefined until the backend ships it → schema omits
        // dateModified.
        jsonDateModified,
        // Carried inside reportDetail (a Record<string,unknown> bag) so the
        // function's return shape stays stable for existing callers; the
        // cost-analysis layout reads `reportDetail.reportFaqs`.
        reportFaqs: Array.isArray(reportFaqs) ? reportFaqs : [],
        // Same Record-bag carry pattern as reportFaqs: the cost-analysis
        // Banner reads `reportDetail.lastUpdated` and forwards it to
        // <WrittenBySection lastUpdated />. Falsy/missing → "" so the
        // line self-hides (no shell, CLS-safe).
        lastUpdated: ModifiedDate || "",
        languageVersions: Array.isArray(languageVersions)
          ? languageVersions
          : null,
        staticWords:
          typeof staticWords === "object" && staticWords !== null
            ? staticWords
            : null,
      },
      seoData: {
        MetaTitle,
        MetaDescription,
        MetaKeywords,
        MetaTags,
        CanonicalUrl,
        BreadCrumb: breadcrumb,
        IsFollow,
        IsIndex,
        language_versions: Array.isArray(languageVersions)
          ? languageVersions
          : null,
      },
    };
  } catch (err) {
    console.error("fetchPostProductReportSummary failed:", err);
    // OLD (preserved per memory rule): return null;
    // A transient failure (no response / 5xx) used to collapse to null the
    // same as a genuine backend "not found", so a real slug hit by a
    // slow/erroring API rendered the same hard 404 as one that never
    // existed. Throw instead so the layout's notFound() is skipped and the
    // nearest error.tsx boundary renders "Something went wrong" instead.
    if (isTransientApiError(err)) {
      throw new Error("Temporarily unable to load PCR report summary.");
    }
    return null;
  }
}

export async function fetchPostReportList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/list`,
      { ...body },
      {
        params: {
          ...params,
        },
        signal,
      },
    );
    if (!response || response.status !== 200) {
      throw new Error("No data found");
    }

    const { data, totalPages } = response.data;

    return { data, totalPages };
  } catch (err) {
    console.error("fetchPostReportList failed:", err);
    return null;
  }
}

export async function fetchPCRReportsList(
  body?: ApiBody,
  params?: ApiParams,
  signal?: AbortSignal,
) {
  try {
    const response = await prLocalClientApi.post(
      `report/pcr/list`,
      { ...body },
      {
        params: {
          ...params,
        },
        signal,
      },
    );
    if (response.status === 200 && response.data !== undefined) {
      return response.data;
    }

    // If status is not 200 or data is undefined
    console.error("No data found or invalid response status:", response.status);
    return null;
  } catch (err) {
    if (signal?.aborted) {
      console.warn("Request was aborted");
      return null;
    }

    // Log other errors
    console.error("Error fetching pcr reports list!!!", err);
    return null;
  }
}

/*
 * NOTE 1 (2026-12-22, PCR v6 design): fetchPostProductsDetail whitelists its return object, so `is_ui_b` had to be added to BOTH the
 * destructure and the return for resolvePcrDesign() (src/lib/pcr/resolveDesign.ts) to see it. Absent on the API today -> undefined -> the
 * switch falls through to the PCR_NEW_DESIGN_SLUGS env rule, then to "legacy". Every other field is unchanged.
 */

/*
 * NOTE 2 (2026-12-22): for PCR the backend sends the flag as `is_pcr_ui_b` (MCR / RC keep `is_ui_b`). Destructure + return above and
 * resolvePcrDesign() now use `is_pcr_ui_b`; the old `is_ui_b` key is no longer read for PCR.
 */
