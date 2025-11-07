// Use standard Request and Response
import { generateCaptchaToken } from "@/utils/helpers";

export async function GET() {
  try {
    // (you can use req.url, req.headers, etc. on this Request object)
    const captchaToken = generateCaptchaToken();
    const captchaText = captchaToken;
    const tokenId = Math.random().toString(36).substring(7);

    // Must `return new Response(...)`
    return new Response(JSON.stringify({
      tokenId,
      captchaText,
    }), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
      },
    });
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 500,
      headers: { "Content-Type": "application/json" }
    });
  }
}
