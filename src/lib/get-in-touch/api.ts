/**
 * API handler for the Get in Touch (QR Contact) form.
 *
 * Endpoint: POST /admin/auth/store-contact-qr-scan
 * Base URL: NEXT_PUBLIC_QR_CONTACT_API_URL (separate service from main API)
 *
 * This is a PUBLIC endpoint — no auth token required.
 * Rate limited: 5 requests per IP per 15 minutes.
 *
 * Uses native fetch (not Axios) since this is a standalone service
 * with different base URL than the main procurement API.
 */

const BASE_URL = process.env.NEXT_PUBLIC_QR_CONTACT_API_URL;

/** Shape of the request body expected by the API */
export interface QRContactPayload {
  name: string;
  email: string;
  mobile: string; // International format e.g. "+919876543210"
  company_name: string;
  designation: string;
  message: string;
}

/** Shape of a successful API response */
interface QRContactSuccessResponse {
  statusCode: 200;
  message: string;
  data: {
    id: number;
    full_name: string;
    email: string;
    mobile: string;
    company_name: string;
    designation: string;
    message: string;
    createdAt: string;
    updatedAt: string;
  };
}

/** Shape of an error API response */
interface QRContactErrorResponse {
  statusCode: 400 | 429 | 500;
  status?: boolean;
  message: string;
}

type QRContactResponse = QRContactSuccessResponse | QRContactErrorResponse;

/**
 * Submits the Get in Touch contact form.
 *
 * Handles all error cases:
 * - 400: Missing fields, invalid email, invalid mobile
 * - 429: Rate limit exceeded (5 requests per 15 min per IP)
 * - 500: Server error
 * - Network errors / timeouts
 *
 * @param payload - Form data with name, email, mobile (with country code), company, designation, message
 * @returns { success: true, data } on success, { success: false, message } on failure
 *
 * @example
 * const result = await submitQRContactForm({
 *   name: "John Doe",
 *   email: "john@company.com",
 *   mobile: "+919876543210",
 *   company_name: "Acme Corp",
 *   designation: "Procurement Manager",
 *   message: "Interested in your services"
 * });
 *
 * if (result.success) {
 *   // Show success message
 * } else {
 *   // Show result.message to user
 * }
 */
export async function submitQRContactForm(
  payload: QRContactPayload
): Promise<{ success: true; data: QRContactSuccessResponse["data"] } | { success: false; message: string }> {
  if (!BASE_URL) {
    console.error("NEXT_PUBLIC_QR_CONTACT_API_URL is not configured");
    return { success: false, message: "Service is temporarily unavailable. Please try again later." };
  }

  try {
    const controller = new AbortController();
    /** 30 second timeout — this API is slow (~12s typical response time) */
    const timeoutId = setTimeout(() => controller.abort(), 30000);

    const response = await fetch(
      `${BASE_URL}/admin/auth/store-contact-qr-scan`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );

    clearTimeout(timeoutId);

    const data: QRContactResponse = await response.json();

    /** 200 — Success */
    if (response.ok && data.statusCode === 200 && "data" in data) {
      return { success: true, data: data.data };
    }

    /** 429 — Rate limited */
    if (response.status === 429) {
      return {
        success: false,
        message: "Too many requests. Please try again after 15 minutes.",
      };
    }

    /** 400 — Validation errors (missing fields, bad email, bad mobile) */
    if (response.status === 400 || data.statusCode === 400) {
      return { success: false, message: data.message || "Please check your input and try again." };
    }

    /** 500 — Server error */
    if (response.status === 500 || data.statusCode === 500) {
      return { success: false, message: "Something went wrong on our end. Please try again later." };
    }

    /** Unexpected response */
    return { success: false, message: data.message || "An unexpected error occurred." };
  } catch (err) {
    /** Network error or timeout */
    if (err instanceof DOMException && err.name === "AbortError") {
      return { success: false, message: "Request timed out. Please check your connection and try again." };
    }

    console.error("submitQRContactForm error:", err);
    return { success: false, message: "Unable to connect to the server. Please try again later." };
  }
}
