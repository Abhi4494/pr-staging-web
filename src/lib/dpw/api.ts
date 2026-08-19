/**
 * API handler for the /dpw page contact forms (footer card + auto-open modal).
 *
 * Endpoint: POST /admin/auth/store-contact-dpw
 * Base URL: NEXT_PUBLIC_QR_CONTACT_API_URL — the `admin_sourcing_compass`
 *           service, i.e. the SAME host that already serves the Get in Touch
 *           (QR scan) form. Verified 2026-08-18 by probing all four candidate
 *           hosts: only admin_sourcing_compass answers this route; both main
 *           PR API tiers (procurement_resource_api / _live) return
 *           `Cannot POST /api/v1/admin/auth/store-contact-dpw` (404). So NO
 *           new environment variable is required, and none is read: this
 *           module and src/lib/get-in-touch/api.ts share the one var.
 *
 * This is a PUBLIC endpoint — no x-auth-token needed (all verification calls
 * were made without one and succeeded), which is why this module uses native
 * fetch rather than the shared axios clients (they inject the service key and
 * are pinned to NEXT_PUBLIC_LOCAL_BASE_URL). Same reasoning as
 * src/lib/get-in-touch/api.ts, which this file mirrors deliberately.
 *
 * VERIFIED BEHAVIOUR (live probes, 2026-08-18):
 *   - 200: {"statusCode":200,"message":"Your query has been submitted
 *     successfully","data":{id, full_name, email, mobile, company_name,
 *     designation, message, inquiryType:"dpw", createdAt, updatedAt}}
 *     Note the server stamps `inquiryType:"dpw"` itself — the client does not
 *     (and cannot) send it.
 *   - Required: name, email, mobile. Missing ANY → 400 {"statusCode":400,
 *     "message":"Please provide all required fields (name, email, mobile)"}.
 *   - Optional (company_name, designation, message) may be empty strings OR
 *     omitted entirely; both persist as NULL.
 *   - Content-Type: application/json is MANDATORY. Without it the body is not
 *     parsed and the request fails the required-fields check with a 400.
 *   - RATE LIMITED: ~5 requests per IP per 15 minutes, shared with the other
 *     routes on this service. Over the limit → HTTP 429 with a body shaped
 *     {"status":false,"message":"Too many requests from this IP, please try
 *     again after 15 minutes."} — note there is NO `statusCode` key on this
 *     one, so it must be detected via the HTTP status, not the body.
 *   - Typical response time ~0.35s (much faster than the ~12s qr-scan route).
 */

/**
 * The one and only base for this service — the same var src/lib/get-in-touch
 * /api.ts reads, because store-contact-dpw and store-contact-qr-scan live on
 * the same host (admin_sourcing_compass). NEXT_PUBLIC_* is inlined at build
 * time, so changing it in the environment needs a redeploy to take effect.
 *
 * SIMPLIFIED 2026-08-19 (user: "the base url is same so you can use
 * NEXT_PUBLIC_QR_CONTACT_API_URL ... infact there is no
 * NEXT_PUBLIC_DPW_CONTACT_API_URL variable in env"). It previously read a
 * dedicated var first, purely as a future split-the-surfaces hook:
 *   const BASE_URL =
 *     process.env.NEXT_PUBLIC_DPW_CONTACT_API_URL ??
 *     process.env.NEXT_PUBLIC_QR_CONTACT_API_URL;
 * That var was never defined in any .env, so the ?? always fell through — the
 * override was dead weight that only made the "not configured" error below
 * name a variable nobody could find. If the two surfaces ever need different
 * hosts, add the dedicated var back here deliberately.
 */
const BASE_URL = process.env.NEXT_PUBLIC_QR_CONTACT_API_URL;

/** Request body accepted by store-contact-dpw. */
export interface DpwContactPayload {
  name: string;
  email: string;
  /** International format, no spaces — e.g. "+919058861391". */
  mobile: string;
  company_name: string;
  designation: string;
  message: string;
}

/** Shape of the `data` object on a 200. */
interface DpwContactSuccessResponse {
  statusCode: 200;
  message: string;
  data: {
    id: number;
    full_name: string;
    email: string;
    mobile: string;
    company_name: string | null;
    designation: string | null;
    message: string | null;
    /** Server-stamped lead source — always "dpw" for this route. */
    inquiryType: string;
    createdAt: string;
    updatedAt: string;
  };
}

/** Shape of a failure. 429 carries `status:false` and NO statusCode. */
interface DpwContactErrorResponse {
  statusCode?: 400 | 429 | 500;
  status?: boolean;
  message: string;
}

type DpwContactResponse = DpwContactSuccessResponse | DpwContactErrorResponse;

export type DpwContactResult =
  | { success: true; data: DpwContactSuccessResponse["data"] }
  | { success: false; message: string };

/**
 * Maps a FormProviderV2 submit body to the API payload.
 *
 * FormProviderV2 builds its body keyed by each field's `apiField` (see
 * handleSubmit in FormProviderv2.tsx), and for a `type:"phone"` field with
 * countryCodeRequired it emits `"<dialCode> <number>"` — e.g. "+91 9058861391".
 * The API wants that with no space, so the whitespace is stripped here.
 *
 * Shared by BOTH /dpw forms so their payloads can never drift:
 *   - ContactModal  → Name, Email, PhoneNumber, CompanyName, Message
 *   - ContactForm   → Name, Email, PhoneNumber, CompanyName, Designation, Message
 * The modal has no Designation input, so that key is simply absent and
 * defaults to "" — which the API accepts and stores as NULL.
 */
export function mapDpwFormBody(
  body: Record<string, unknown>,
): DpwContactPayload {
  const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

  /**
   * Normalise to strict international format: a leading "+" followed by
   * digits only.
   *
   * More than a space-strip, because DpwPhoneInput is a bare type="tel" with
   * no sanitisation — a visitor can legitimately type "(905) 886-1391" or
   * "905.886.1391", and the API rejects anything non-numeric with a 400
   * ("Please provide a valid mobile number in international format"). Every
   * such lead would be lost for a purely cosmetic reason.
   *
   *   "+91 9058861391"    → "+919058861391"
   *   "+1 (905) 886-1391" → "+19058861391"
   */
  const phone = str(body.PhoneNumber);
  const mobile = phone
    ? (phone.startsWith("+") ? "+" : "") + phone.replace(/\D/g, "")
    : "";

  return {
    name: str(body.Name),
    email: str(body.Email),
    mobile,
    company_name: str(body.CompanyName),
    designation: str(body.Designation),
    message: str(body.Message),
  };
}

/**
 * Submits a /dpw contact lead.
 *
 * NEVER throws — every failure path (validation, rate limit, server error,
 * network drop, timeout, malformed JSON) resolves to
 * `{ success: false, message }` with a user-presentable message. Callers
 * decide whether to re-throw; the two /dpw forms do, so FormProviderV2 turns
 * the message into an error toast and the thank-you popup stays closed.
 *
 * @returns { success: true, data } on a confirmed 200, else { success: false, message }
 */
export async function submitDpwContactForm(
  payload: DpwContactPayload,
): Promise<DpwContactResult> {
  if (!BASE_URL) {
    console.error(
      "NEXT_PUBLIC_QR_CONTACT_API_URL is not configured",
    );
    return {
      success: false,
      message: "Service is temporarily unavailable. Please try again later.",
    };
  }

  try {
    const controller = new AbortController();
    /**
     * 30s ceiling. The route itself answers in ~0.35s, but this matches the
     * sibling qr-scan handler and leaves room for a cold start rather than
     * failing a lead that would have landed.
     */
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(`${BASE_URL}/admin/auth/store-contact-dpw`, {
      method: "POST",
      // MANDATORY — without it the server does not parse the body and
      // answers 400 "Please provide all required fields". Verified.
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: controller.signal,
    });

    clearTimeout(timeoutId);

    /**
     * Body parse is guarded: an upstream 502/504 from the proxy returns HTML,
     * not JSON, and an unguarded .json() would throw a SyntaxError that reads
     * as a network failure to the user.
     */
    let data: DpwContactResponse;
    try {
      data = (await response.json()) as DpwContactResponse;
    } catch {
      return {
        success: false,
        message: response.ok
          ? "We could not confirm your submission. Please try again."
          : "Something went wrong on our end. Please try again later.",
      };
    }

    /** 200 — success. Both the HTTP status and the envelope must agree. */
    if (response.ok && data.statusCode === 200 && "data" in data) {
      return { success: true, data: data.data };
    }

    /**
     * 429 — rate limited (~5 per IP per 15 min, shared across this service).
     * Checked FIRST and by HTTP status, because this response carries no
     * `statusCode` key to match on.
     */
    if (response.status === 429) {
      return {
        success: false,
        message:
          data.message ||
          "Too many requests. Please try again after 15 minutes.",
      };
    }

    /** 400 — validation (missing name/email/mobile, bad email or mobile). */
    if (response.status === 400 || data.statusCode === 400) {
      return {
        success: false,
        message: data.message || "Please check your input and try again.",
      };
    }

    /** 500 — server-side failure. Hide the internals from the visitor. */
    if (response.status >= 500 || data.statusCode === 500) {
      return {
        success: false,
        message: "Something went wrong on our end. Please try again later.",
      };
    }

    /** Anything else — surface whatever the API said, else a generic line. */
    return {
      success: false,
      message: data.message || "An unexpected error occurred.",
    };
  } catch (err) {
    /** Timeout (AbortController) vs. an actual network failure. */
    if (err instanceof DOMException && err.name === "AbortError") {
      return {
        success: false,
        message:
          "Request timed out. Please check your connection and try again.",
      };
    }

    console.error("submitDpwContactForm error:", err);
    return {
      success: false,
      message: "Unable to connect to the server. Please try again later.",
    };
  }
}
