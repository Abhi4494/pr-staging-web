import {
  AnyFunction,
  API_BLOG_TYPE,
  FocusEvent,
  Option,
  PCR_API_PRODUCT_TYPE,
  REF,
  SetState,
} from "@/types";
import React, { SyntheticEvent } from "react";
// 2026-08-26: OG/Twitter share-image constants below now derive their URL from
// the single source of truth in @/data/seoConstants instead of hardcoding the
// production origin, so the next logo swap is a one-line change there.
// seoConstants has ZERO runtime dependencies (string constants + pure arrow
// functions), so pulling it into helpers.ts — which is imported almost
// everywhere — adds no meaningful bundle weight.
import { seoLogo } from "@/data/seoConstants";
// 2026-06-30 (perf/lcp-lab-experiments — JS bundle action #2): react-toastify
// used to be statically imported here. Because helpers.ts is imported by a very
// large number of components across the app, that single static import dragged
// the react-toastify runtime (~30 KB decoded) into the shared/main bundle on
// EVERY page — even pages that never fire a toast. PSI flagged exactly this
// under "Reduce unused JavaScript". Fix: import only the TYPES statically
// (`import type` is fully erased at build time → zero runtime bytes), and
// lazy-load the runtime `toast` object on first use inside handleNotify() via a
// dynamic import(). ToastContainer is already deferred elsewhere (ClientOnlyWidgets
// + requestIdleCallback), so this static import was the last eager path keeping
// react-toastify in the main bundle.
// OLD (preserved per repo "never delete old code" rule):
//   import { toast, ToastClassName, ToastIcon } from "react-toastify";
import type { ToastClassName, ToastIcon } from "react-toastify";

export function groupByChunk<T>(items: T[], chunkSize: number): T[][] {
  const grouped: T[][] = [];

  for (let i = 0; i < items.length; i += chunkSize) {
    grouped.push(items.slice(i, i + chunkSize));
  }

  return grouped;
}

export function isEven(n: number) {
  return n % 2 === 0;
}

export function isOdd(n: number) {
  return n % 2 !== 0;
}

/**
 * Split a "Full Name" string into a first / last pair for the hidden
 * first_name + last_name fields that back the single visible Full Name input
 * (the 2026-05-28 SubscribeForm reference, since ported sitewide).
 *   - 0 words  → { first: "", last: "" }
 *   - 1 word   → { first: <word>, last: "" }       (e.g. "Madonna")
 *   - 2 words  → { first: <w0>, last: <w1> }       (e.g. "John Doe")
 *   - 3+ words → last word goes to `last`, all preceding words join into
 *                `first` ("Deep prakash pandey" → first: "Deep prakash",
 *                last: "pandey")
 * Whitespace is normalised (multiple/leading/trailing spaces collapsed).
 * Shared helper extracted from the inline copies in the request-sample /
 * subscribe forms so the contact-us forms can reuse it without duplicating.
 */
export function splitFullName(full: string): { first: string; last: string } {
  const parts = (full || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return { first: "", last: "" };
  if (parts.length === 1) return { first: parts[0], last: "" };
  const last = parts[parts.length - 1];
  const first = parts.slice(0, -1).join(" ");
  return { first, last };
}

export const IS_ENV_LOCAL = process.env.NEXT_PUBLIC_ENV === "development";

export function convertDataToProductTypeData(data: PCR_API_PRODUCT_TYPE[]) {
  return data.map((d: PCR_API_PRODUCT_TYPE) => ({
    id: d.ProductID,
    title: d.Name,
    industryId: d.CategoryID,
    description: d.PCReportDescription,
    url: d.Url,
    reports:
      d.pcr_report_list.length > 0
        ? d.pcr_report_list.map((r) => ({
            id: r.PCReportID,
            ...r,
          }))
        : [],
  }));
}

export function convertDataToBlogList(data: API_BLOG_TYPE[]) {
  const convertedData = data.map((d: API_BLOG_TYPE) => {
    return {
      id: d.BlogID,
      headline: d.Title,
      content: d.ShortDescription,
      date: d.PublishedDate,
      // blogBgImage: `/blog-listing/blog-${Math.floor(i % 7)}.webp`,
      blogBgImage: d.CardImage,
      Url: d.Url,
      categoryName: d.categoryName,
    };
  });
  return convertedData;
}

export const randInt = (min: number, max: number) =>
  Math.floor(Math.random() * (max - min + 1)) + min;

export const randFloat = (min: number, max: number) =>
  Math.random() * (max - min) + min;

export const arr = (num: number) =>
  Array.from({ length: num }, (_, i) => i + 1);

export function extractPlainTextMultipleTags(html: string, tags: string[]) {
  const tagPattern = tags.join("|"); // e.g. "h3|p|span"
  const regex = new RegExp(`<(${tagPattern})[^>]*>(.*?)<\\/\\1>`, "gis");
  const results: { [key: string]: string[] } = {};

  for (const tag of tags) {
    results[tag] = [];
  }

  let match;
  while ((match = regex.exec(html)) !== null) {
    const tag = match[1]; // which tag matched (e.g. h3, p, span)
    const inner = match[2].replace(/<[^>]+>/g, "").trim(); // strip nested tags
    if (inner) results[tag].push(inner);
  }

  return results;
}

export function extractTypes(obj: Record<string, unknown>) {
  const types: Record<string, string> = {};
  for (const key in obj) {
    types[key] = obj[key] === null ? "null" : typeof obj[key];
  }
  return types;
}

function generateTailwindClasses(
  tagName: string,
  classNames: string[],
  scope?: "direct" | "all",
  pseudoClassNames?: { [key: string]: string },
): string {
  if (!tagName || classNames.length === 0) return "";

  const prefix = scope === "direct" ? "&>" : "&_"; // &> for direct, &_ for all

  const classArray = classNames.flatMap((c) => c.split(" "));
  // Regular child classes
  const childClasses = tagName
    ? classArray.map((c) => `[${prefix}${tagName}]:${c}`).join(" ")
    : classArray.join(" ");

  // Pseudo classes
  const pseudoClasses = pseudoClassNames
    ? Object.entries(pseudoClassNames)
        .flatMap(([pseudo, valueStr]) =>
          valueStr
            .split(" ")
            .map((v) =>
              tagName
                ? `[${prefix}${tagName}]:${pseudo}:${v}`
                : `${pseudo}:${v}`,
            ),
        )
        .join(" ")
    : "";

  // Combine normal classes + pseudo classes
  return [childClasses, pseudoClasses].filter(Boolean).join(" ");
}

export const cn = generateTailwindClasses;

export function wrapHTMLWithContainer(
  html: TrustedHTML,
  tagName: string,
  container?: string,
): TrustedHTML {
  const containerTag = container || "div"; // Default to 'div' if container is not provided

  // Create a regular expression to match the given tag and its content (including the tag itself)
  const regex: RegExp = new RegExp(
    `<${tagName}(\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`, // Match the tag including attributes
    "gi",
  );

  // Check if the tag exists in the HTML string
  const tagExists: boolean = regex.test(String(html));

  // If the tag doesn't exist, return the original HTML
  if (!tagExists) {
    return html;
  }

  // Array to store the wrapped HTML content
  const matches: string[] = [];

  let count = 0;

  // Match result variable
  let match: RegExpExecArray | null;

  // Find all occurrences of the tag and wrap them with the container
  while ((match = regex.exec(String(html))) !== null) {
    // Wrap the matched HTML (including the tag) with the specified container tag
    const wrapped: string = `<${containerTag} class="${tagName}-container${
      count ? count : ""
    }">${match[0]}</${containerTag}>`;
    // Push the wrapped HTML to the matches array
    matches.push(wrapped);
    count += 1;
  }

  // If no match was found, return the original HTML
  if (matches.length === 0) {
    return html;
  }

  // Replace the original tags in the HTML with the wrapped content
  // Use matches.shift() to get the next wrapped HTML from the array
  const replaced = String(html).replace(regex, () => matches.shift() || "");
  return replaced as TrustedHTML;
}

export function wrapTagWithContainer(
  html: string,
  tagName: string,
  container: string = "div",
): string {
  const regex = new RegExp(
    `<${tagName}(\\s[^>]*)?>([\\s\\S]*?)<\\/${tagName}>`,
    "gi",
  );
  let count = 1;
  return html.replace(regex, (match) => {
    const className = `${tagName}-container ${tagName}-container${count}`;
    count += 1;
    // a11y (2026-07-13): every call site passes tagName="table", and the
    // wrapper carries `overflow-x: auto` (see style.css `.table-container`).
    // A scrollable container that isn't keyboard-focusable trips axe
    // "scrollable-region-focusable" (serious) — keyboard/AT users can't
    // scroll it. `tabindex="0"` puts it in the tab order so arrow keys can
    // scroll the overflowing table. Applies everywhere this helper is used
    // (resource-center price/historical tables + blog / blogs / news-article
    // detail), so all injected-HTML tables get keyboard access from one spot.
    return `<${container} class="${className}" tabindex="0">${match}</${container}>`;
  });
}

export function cout(value: unknown, text?: string) {
  if (value === "") return;
  console.log(value, !!text ? text : "vcd");
}

export function cnotout(value: unknown) {
  if (false) console.log(value, "vcd");
}

export function handleScrollIntoView<T extends Element>(
  ref: React.RefObject<T | null>,
  block?: ScrollLogicalPosition,
  behavior?: ScrollBehavior,
  inline?: ScrollLogicalPosition,
) {
  ref.current?.scrollIntoView({
    behavior: behavior ?? "smooth", // Smooth scrolling
    block: block ?? "center", // Center the tab vertically within the container
    inline: inline ?? "center", // Center the tab horizontally
  });
}

export function handleRefScrollIntoView<T extends Element>(
  ref: React.RefObject<T | null>,
  block?: ScrollLogicalPosition,
  behavior?: ScrollBehavior,
  inline?: ScrollLogicalPosition,
) {
  ref.current?.scrollIntoView({
    behavior: behavior ?? "smooth", // Smooth scrolling
    block: block ?? "center", // Center the tab vertically within the container
    inline: inline ?? "center", // Center the tab horizontally
  });
}

export function preventDefault(e: SyntheticEvent) {
  e.preventDefault();
}

export const handleNotify = ({
  type,
  message,
  className,
  icon,
}: {
  type?: "Default" | "info" | "success" | "warning" | "error";
  message?: string;
  className?: ToastClassName;
  icon?: ToastIcon;
}) => {
  const msg = message ?? "This is a toast notification !";
  // 2026-06-30 (JS action #2): lazy-load react-toastify on the FIRST toast.
  // The dynamic import() splits the library into its own chunk that the browser
  // only fetches when a toast is actually requested (form submit, error, etc.),
  // keeping ~30 KB out of the initial/main bundle. The sub-100ms network delay
  // before the very first toast paints is imperceptible for a notification, and
  // every later toast hits the now-cached chunk synchronously. handleNotify's
  // return value was already `void` (the old switch returned nothing), so making
  // the dispatch asynchronous breaks no caller.
  // OLD (synchronous, statically-imported `toast` — preserved per repo rule):
  //   switch (type) {
  //     case "error":   toast.error(msg, { icon, className }); break;
  //     case "warning": toast.warn(msg,  { icon, className }); break;
  //     case "info":    toast.info(msg,  { icon, className }); break;
  //     case "success": toast.success(msg, { icon, className }); break;
  //     default:        toast(msg,       { icon, className }); break;
  //   }
  void import("react-toastify").then(({ toast }) => {
    switch (type) {
      case "error":
        toast.error(msg, {
          icon: icon,
          className: className,
        });
        break;
      case "warning":
        toast.warn(msg, {
          icon: icon,
          className: className,
        });
        break;
      case "info":
        toast.info(msg, {
          icon: icon,
          className: className,
        });
        break;
      case "success":
        toast.success(msg, {
          icon: icon,
          className: className,
        });
        break;
      default:
        toast(msg, {
          icon: icon,
          className: className,
        });
        break;
    }
  });
};

export function removeKey<T extends object, K extends keyof T>(
  obj: T,
  key: K,
): Omit<T, K> {
  const rest = { ...obj };
  delete rest[key];
  return rest;
}

export function scrollToTabStart(tabEl: HTMLElement) {
  const parent = tabEl.closest(".overflow-x-auto") as HTMLElement | null;
  if (!parent) return;
  const parentRect = parent.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();
  const paddingLeft = parseFloat(getComputedStyle(parent).paddingLeft) || 0;
  const scrollLeft =
    parent.scrollLeft + (tabRect.left - parentRect.left) - paddingLeft;
  parent.scrollTo({ left: scrollLeft, behavior: "smooth" });
}

export function scrollTabIntoView(
  tabEl: HTMLElement,
  position: "left" | "center" | "right" = "center",
) {
  const parent = tabEl.closest(".overflow-x-auto") as HTMLElement | null;
  if (!parent) return;

  const parentRect = parent.getBoundingClientRect();
  const tabRect = tabEl.getBoundingClientRect();
  const parentStyles = getComputedStyle(parent);
  const paddingLeft = parseFloat(parentStyles.paddingLeft) || 0;
  const paddingRight = parseFloat(parentStyles.paddingRight) || 0;

  let scrollLeft: number;

  switch (position) {
    case "left":
      scrollLeft =
        parent.scrollLeft + (tabRect.left - parentRect.left) - paddingLeft;
      break;

    case "center":
      scrollLeft =
        parent.scrollLeft +
        (tabRect.left - parentRect.left) -
        parent.offsetWidth / 2 +
        tabEl.offsetWidth / 2;
      break;

    case "right":
      scrollLeft =
        parent.scrollLeft + (tabRect.right - parentRect.right) + paddingRight;
      break;

    default:
      scrollLeft = parent.scrollLeft;
  }

  parent.scrollTo({
    left: scrollLeft,
    behavior: "smooth",
  });
}

export function highLightMatch(label: string, query: string) {
  if (!query) return { beforeMatch: label, match: "", afterMatch: "" };

  const index = label.toLowerCase().indexOf(query.toLowerCase());
  if (index === -1) return { beforeMatch: label, match: "", afterMatch: "" };

  const beforeMatch = label.slice(0, index);
  const match = label.slice(index, index + query.length);
  const afterMatch = label.slice(index + query.length);

  return {
    beforeMatch,
    match,
    afterMatch,
  };
}

export function handleScrollHelper<T = HTMLDivElement>(
  // ref: RefObject<HTMLDivElement>,         // Type for the ref parameter
  ref: REF<T>, // Type for the ref parameter
  loadMoreFunction: () => void, // Type for the function to be executed
  threshold: number = 0.8, // The threshold (default to 80%)
) {
  const current = ref.current as unknown as HTMLElement | null;
  if (!current) return;

  const scrollTop = current.scrollTop;
  const scrollHeight = current.scrollHeight;
  const clientHeight = current.clientHeight;
  const scrollThreshold = scrollHeight * threshold; // Threshold percentage of scrollHeight

  // If user has scrolled to the threshold or beyond, trigger the loadMoreFunction
  if (scrollTop + clientHeight >= scrollThreshold) {
    loadMoreFunction();
  }
}

export function handleBlurHelper<T = HTMLDivElement>(
  event: FocusEvent,
  ref: REF<T>, // Type for the ref parameter
  fn: AnyFunction,
) {
  if (
    ref.current &&
    !(ref.current as unknown as HTMLElement).contains(event.relatedTarget)
  ) {
    fn(); // Execute the provided function when focus is lost
  }
}

// utils/helpers.ts

export function sortDataByMatch(
  data: Option[],
  query: string,
  sortBy?: "label" | "value" | "displayLabel" | "displayValue",
): Option[] {
  if (data.length === 0 || !query) return data;

  const key = sortBy ? sortBy : "label";

  return data.sort((a, b) => {
    const matchA = a[key]?.toLowerCase().includes(query.toLowerCase());
    const matchB = b[key]?.toLowerCase().includes(query.toLowerCase());
    // If both or neither match, maintain original order
    if (matchA === matchB) return 0;
    // Otherwise, put matching items at the top
    return matchA ? -1 : 1;
  });
}

export function isArrayValidAndNotEmpty<T>(
  arr: T[] | undefined | null,
): arr is T[] {
  return Array.isArray(arr) && arr.length > 0;
}

// ─── CAPTCHA CONFIG (single source of truth — flip these to change behavior site-wide) ───
// CAPTCHA_LENGTH: how many characters the captcha shows. Used as default length everywhere.
// CAPTCHA_MODE: which character set to pick from.
//   - "alphanumeric" → A–Z, a–z, 0–9 (current default; case-sensitive verification)
//   - "numeric"      → 0–9 only  (back-door switch for the future; flip this constant and ship)
// NOTE: verification is a plain string compare in FormProviderv2 (`captcha !== formData["captchaInput"]`),
//       so switching mode requires no verification-side changes.
export type CaptchaMode = "alphanumeric" | "numeric";
export const CAPTCHA_LENGTH: number = 4;
// 2026-06-08 — flipped to numbers-only per requirement (captcha = 4 digits).
// This is the documented back-door switch; CAPTCHA_LENGTH stays 4 and every
// canvas instance + generateCaptchaToken picks this up with no other change.
// OLD: "alphanumeric" (A–Z, a–z, 0–9) — restore that value to revert.
export const CAPTCHA_MODE: CaptchaMode = "numeric";

// Canvas dimensions for the rendered captcha image — used by EVERY canvas instance
// site-wide (CaptchaInputV2 + the 5 inline canvases in popups/purchase forms).
// Sized to fit CAPTCHA_LENGTH=4 comfortably (≈32px per slot). If CAPTCHA_LENGTH ever
// changes, bump CAPTCHA_CANVAS_WIDTH accordingly (rule of thumb: ~32px per char + 32px padding).
// OLD (pre-2026-05-19): 230×42 — sized for 7 chars, looked over-spaced/uneven once length dropped to 4.
export const CAPTCHA_CANVAS_WIDTH: number = 150;
export const CAPTCHA_CANVAS_HEIGHT: number = 42;

// Character pools per mode — kept separate so adding new modes later is a one-line change.
const CAPTCHA_CHARSETS: Record<CaptchaMode, string> = {
  alphanumeric: "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789",
  numeric: "0123456789",
};

// Function to generate a random CAPTCHA token (string)
// Defaults to CAPTCHA_LENGTH + CAPTCHA_MODE so all call-sites pick up changes from the config above.
// Both args are optional overrides — callers can still force a specific length/mode (e.g. tests).
export const generateCaptchaToken = (
  length: number = CAPTCHA_LENGTH,
  mode: CaptchaMode = CAPTCHA_MODE,
): string => {
  // const length = 6; // Define the length of the CAPTCHA token
  // OLD (pre-2026-05-19): length defaulted to 7 and charset was hard-coded inline.
  // const characters =
  //   "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
  const characters = CAPTCHA_CHARSETS[mode]; // resolve charset from mode (back-door switch lives here)
  let captcha = "";

  for (let i = 0; i < length; i++) {
    captcha += characters.charAt(Math.floor(Math.random() * characters.length));
  }

  return captcha;
};

// Generate a CAPTCHA token
export const captchaToken = generateCaptchaToken();

// Strips whatever the user typed down to what a real captcha could ever be:
// same charset as CAPTCHA_MODE, capped at CAPTCHA_LENGTH. Every captcha input
// site-wide runs its onChange value through this so typing extra characters
// or the wrong charset is impossible rather than just failing on submit.
// Reuses CAPTCHA_CHARSETS so it stays in lockstep with generateCaptchaToken —
// flip CAPTCHA_MODE/CAPTCHA_LENGTH above and both adapt with no other change.
export const sanitizeCaptchaInput = (
  value: string,
  length: number = CAPTCHA_LENGTH,
  mode: CaptchaMode = CAPTCHA_MODE,
): string => {
  const allowedChars = new Set(CAPTCHA_CHARSETS[mode]);
  let result = "";
  for (const char of value) {
    if (result.length >= length) break;
    if (allowedChars.has(char)) result += char;
  }
  return result;
};

// Strips everything but digits from a phone-number field's typed value.
// Deliberately does NOT cap length — a valid national number can be shorter
// or longer than 10 digits depending on country, and the dial code is a
// separate field/prefix, not part of this value — so length is left to
// whatever validation the caller already does. Letters/symbols are never
// valid in a phone number in any country, so filtering those is safe
// everywhere this is used.
export const sanitizePhoneDigits = (value: string): string =>
  value.replace(/[^0-9]/g, "");

// The same anchored email shape already used (and proven safe) elsewhere in
// the codebase — PurchaseForm.tsx / PCRPurchaseForm.tsx have used this exact
// pattern for real submissions for a while. Reused here rather than inventing
// a stricter/looser variant so "valid email" means the same thing everywhere.
// Anchored (^...$), unlike the popups' old /\S+@\S+\.\S+/, which matched a
// SUBSTRING and so passed values with junk before/after a valid-looking core.
export const EMAIL_PATTERN = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;

// Strips characters an email can never legitimately contain, at the
// keystroke — the anchored EMAIL_PATTERN above still does the real
// (whole-value) validation on submit; this just stops obviously-wrong
// characters (`!`, `#`, `(`, `)`, etc.) from being typed at all.
export const sanitizeEmailCharacters = (value: string): string =>
  value.replace(/[^a-zA-Z0-9._%+@-]/g, "");

// Strips characters a person's name can never legitimately contain, at the
// keystroke: keeps letters from ANY script (\p{L}), combining marks for
// accented letters typed via composing input (\p{M}), spaces, hyphens (for
// hyphenated names like "Anne-Marie"), and straight/curly apostrophes (for
// names like "O'Brien"). Deliberately unicode-aware rather than [a-zA-Z]
// only, so this doesn't reject real names in non-Latin scripts.
export const sanitizeNameInput = (value: string): string =>
  value.replace(/[^\p{L}\p{M}\s'’-]/gu, "");

// ─── Field length caps (single source of truth) ───────────────────────────
// NAME_MAX_LENGTH: 100 — no RFC for this, but a generous, widely-used
// practical convention for a full name (covers multi-part/titled names)
// while still blocking paste-spam.
// EMAIL_MAX_LENGTH: 254 — NOT a guess. RFC 5321 caps a valid email address's
// total length at 254 characters (64 local-part + "@" + 255 domain, clamped
// by SMTP path-length rules); anything longer cannot be a real address.
// COMPANY_NAME_MAX_LENGTH: 150 — generous enough for long legal/trading
// names while still blocking abuse; company names have no length RFC either.
// These are applied as native HTML `maxLength` attributes wherever these
// fields render, which the browser enforces on typing/paste directly — no
// separate JS-side truncation needed alongside the character-class filters
// above.
export const NAME_MAX_LENGTH = 100;
export const EMAIL_MAX_LENGTH = 254;
export const COMPANY_NAME_MAX_LENGTH = 150;

// utils/fileValidators.ts

/**
 * Map extensions to their MIME types
 */
export function getAllowedMimeTypes(extensions: string[] | string): string[] {
  const mimeMap: Record<string, string> = {
    pdf: "application/pdf",
    doc: "application/msword",
    docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    rtf: "application/rtf",
    odt: "application/vnd.oasis.opendocument.text",
    txt: "text/plain",
    png: "image/png",
    jpg: "image/jpeg",
    jpeg: "image/jpeg",
  };

  if (typeof extensions === "string") {
    if (extensions.toLowerCase() in mimeMap) {
      return [mimeMap[extensions.toLowerCase()]];
    } else if (
      ["all", "ALL", "All", "ALl", "AlL", "aLL", "alL", "aLl"].includes(
        extensions,
      )
    ) {
      return Object.values(mimeMap);
    } else {
      return [];
    }
  }

  return extensions
    .map((ext) => mimeMap[ext.toLowerCase()])
    .filter((type): type is string => Boolean(type));
}

/**
 * Build a reusable validator for file inputs.
 *
 * @param extensions - allowed file extensions (e.g. ['pdf', 'doc', 'docx'])
 * @param maxSizeMB - maximum file size in MB (default: 5)
 * @param fieldLabel - label for clearer error messages
 */
export function createFileValidator(
  extensions: string[],
  maxSizeMB = 5,
  fieldLabel = "file",
) {
  const allowedTypes = getAllowedMimeTypes(extensions);

  return (value: FileList | string | null): string | null => {
    if (!value || (typeof value === "string" && !value.trim())) {
      return `Please upload your ${fieldLabel}`;
    }

    const file = value instanceof FileList ? value[0] : null;

    if (file) {
      if (!allowedTypes.includes(file.type)) {
        return `Only ${extensions.join(", ")} files are allowed`;
      }

      if (file.size > maxSizeMB * 1024 * 1024) {
        return `File size must be less than ${maxSizeMB}MB`;
      }
    }

    return null;
  };
}

/**
 * Optional utility if you want to generate the `accept` attribute automatically.
 */
export function buildAcceptString(extensions: string[]): string {
  return extensions.map((ext) => `.${ext}`).join(",");
}

export function objectToFormData(obj: Record<string, unknown>): FormData {
  const formData = new FormData();

  Object.entries(obj).forEach(([key, value]) => {
    if (value === undefined || value === null) return;
    // If value is File or Blob, append directly
    if (value instanceof File || value instanceof Blob) {
      formData.append(key, value);
    } else {
      // Convert non-files to strings
      formData.append(key, String(value));
    }
  });

  return formData;
}

export function formatDate(dateString: string): string {
  const date = new Date(dateString.split("-").reverse().join("-")); // Adjust for date format (DD-MM-YYYY)
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function arrayToMap<T, K extends keyof T>(
  array: T[],
  key: K,
): Map<T[K], T> {
  return new Map(array.map((item) => [item[key], item]));
}

export function calculatePercentage(amount: number, percent: number): number {
  return (amount * percent) / 100;
}

export function subtract(a: number, b: number): number {
  return Math.abs(a - b);
}

export const handleCaptchaRefresh = (
  delay: number = 500,
  setCaptcha: SetState<string>,
  fn?: SetState<boolean>,
) => {
  const captcha = generateCaptchaToken();
  fn?.(true);
  setTimeout(() => {
    setCaptcha(captcha);
    fn?.(false);
  }, delay);
};

export function areAllFieldsFilled(obj: Record<string, unknown>): boolean {
  // Iterate through the object and check if any field is empty
  return Object.values(obj).every(
    (value) => value !== null && value !== undefined && value !== "",
  );
}

export function areKeysFilled(
  obj: Record<string, unknown>,
  keys: string[],
): boolean {
  // Iterate through the provided keys and check if their values are not empty
  return keys.every((key) => {
    const value = obj[key];
    return value !== null && value !== undefined && value !== "";
  });
}

export const round = (value: number): number => Math.round(value);
export const floor = (value: number): number => Math.floor(value);
export const ceil = (value: number): number => Math.ceil(value);
export const exponent = (base: number, power: number): number => {
  return Math.pow(base, power);
};
export const fixed = (value: number, decimals?: number): string => {
  if (Number.isNaN(value)) return "0.00";
  return value.toFixed(decimals ?? 2);
};

export function capitalize(str: string, split: string = "-"): string {
  return str
    .split(split)
    .map((t) => t.charAt(0).toUpperCase() + t.slice(1))
    .join(" ");
}
export function splitAndJoin(
  str: string,
  split: string = "-",
  join: string = "",
): string {
  return str.split(split).join(join);
}

export function containsString(mainStr: string, searchStr: string): boolean {
  return mainStr.includes(searchStr);
}

export function convertObjectToFormData(obj: Record<string, unknown>) {
  const formDataObject = new FormData();
  // Loop over each key-value pair in the body object
  for (const key in obj) {
    const value = obj[key];
    if (value instanceof File || value instanceof Blob) {
      formDataObject.append(key, value);
    } else {
      formDataObject.append(key, String(value));
    }
  }
  return formDataObject;
}

export const sliceUntil = (text: string, keyword: string) => {
  const index = text.toLowerCase().indexOf(keyword.toLowerCase());
  return index !== -1 ? text.slice(0, index + keyword.length).trim() : text;
};

// Site-wide fallback share image.
//
// `seoImage` feeds `twitter.images` and `seoImageObj` feeds `openGraph.images`
// in the `metadata` export of ~190 pages — it is what renders on a link preview
// whenever a page has no image of its own.
//
// 2026-08-26 (two fixes in one):
//
//   1. LOGO SWAP. Was pointing at /pr-logo.webp, the RETIRED "Procurement
//      Resource by CLAIGHT" stacked lockup. Now resolves to the current
//      "Procurement Resource | claight" mark via seoLogo() — the same asset the
//      header, footer and every JSON-LD schema use, so branding is finally
//      consistent across page chrome, structured data and social previews.
//
//   2. HONEST DIMENSIONS. The old object declared width 1200 / height 630. That
//      was never true: /pr-logo.webp is a 737x281 PNG (mislabelled .webp). The
//      declared size is what crawlers use to lay the card out before the bytes
//      arrive, so a wrong value makes the preview render badly. The values below
//      are the real intrinsic dimensions of pr_claight_logo_v2.webp.
//
// NOTE for whoever touches this next: 1172x212 is a ~5.5:1 wordmark, not the
// 1.91:1 that Facebook/X/LinkedIn want for a large summary card. It is CORRECT
// metadata, but these platforms will letterbox it or fall back to a small
// thumbnail. The proper fix is a purpose-built 1200x630 share card with the logo
// centred on a branded background; when that asset exists, point the two
// constants below at it and restore width 1200 / height 630.
//
// Old values (retired logo + fictional dimensions — kept for rollback):
// export const seoImage =
//   "https://www.procurementresource.com/pr-logo.webp";
//
// export const seoImageObj = {
//   url: "https://www.procurementresource.com/pr-logo.webp",
//   width: 1200,
//   height: 630,
//   alt: "Procurement Resource Logo",
// };
export const seoImage = seoLogo();

export const seoImageObj = {
  url: seoLogo(),
  // Intrinsic size of public/pr_claight_logo_v2.webp — verified by decoding the
  // WebP VP8X header, not copied from the previous (incorrect) declaration.
  width: 1172,
  height: 212,
  alt: "Procurement Resource Logo",
};

// Helper function to format the value
export const getFormattedValue = (value: number | undefined): string => {
  return value ? `${value}+` : "";
};

export function transformSlug(slug: string): string {
  // Split the slug at the hyphens
  const parts = slug.split("-");

  // Find the part that is the product name (it's the last part after the last hyphen)
  const productName = parts.pop();

  // Capitalize the product name
  const capitalizedProductName = productName
    ? productName.charAt(0).toUpperCase() + productName.slice(1)
    : "";

  // Join the remaining parts with commas and then append the capitalized product name
  const formattedSlug = `${parts.join(",")}-${capitalizedProductName}`;

  return formattedSlug;
}

//share function
export const handleShare = async () => {
  if (typeof window === "undefined") return;

  if (navigator.share) {
    try {
      await navigator.share({
        title: document.title,
        url: window.location.href,
      });
    } catch (err) {
      console.log("Share cancelled", err);
    }
  } else {
    try {
      await navigator.clipboard.writeText(window.location.href);
      alert("Link copied to clipboard!");
    } catch (err) {
      console.log("Clipboard failed", err);
    }
  }
};
export const handleShareV2 = async (options?: {
  title?: string;
  text?: string;
  url?: string;
}) => {
  if (typeof window === "undefined") return;

  const shareData = {
    title: options?.title || document.title,
    text: options?.text || "",
    url: options?.url || window.location.href,
  };

  if (navigator.share) {
    await navigator.share(shareData);
  } else {
    await navigator.clipboard.writeText(shareData.url);
    alert("Link copied to clipboard!");
  }
};
//print function
export const handlePrint = () => {
  if (typeof window === "undefined") return;
  window.print();
};

export const pageNotFound = {
  title: "Page Not Found - Procurement Resource",
  description: "Page Not Found - Procurement Resource",
  alternates: {
    canonical: "https://www.procurementresource.com/error-404",
  },
  keywords: "Page Not Found",
  robots: {
    index: false,
    follow: false,
  },
  other: {
    "meta-tags": null,
    breadcrumb: "Page Not Found",
  },
};

// Sibling of pageNotFound (2026-09-08): metadata for the TRANSIENT-failure
// case on ISR detail routes, distinct from a genuine 404. Used by a route's
// generateMetadata when its fetcher call throws (see
// TransientErrorFallback.tsx for the full rationale on why these routes
// catch-and-render-inline instead of throwing past this point). noindex for
// the same reason as pageNotFound — this content is never meant to be the
// canonical answer for the slug, it's a transient blip.
export const pageTemporarilyUnavailable = {
  title: "Something Went Wrong - Procurement Resource",
  description:
    "We're having trouble loading this page right now. Please try again in a few moments.",
  robots: {
    index: false,
    follow: false,
  },
};
