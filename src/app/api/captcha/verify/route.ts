export async function POST(req: Request) {
  try {
    const { captchaInput, correctCaptcha } = await req.json();

    if (correctCaptcha && captchaInput === correctCaptcha) {
      // CAPTCHA validation passed
      return new Response(
        JSON.stringify({ message: "Captcha passed, form can proceed!" }),
        {
          status: 200,
          headers: { "Content-Type": "application/json" },
        }
      );
    } else {
      // CAPTCHA validation failed
      return new Response(JSON.stringify({ error: "Invalid CAPTCHA" }), {
        status: 400,
        headers: { "Content-Type": "application/json" },
      });
    }
  } catch (error) {
    return new Response(JSON.stringify({ error: String(error) }), {
      status: 405,
      headers: { "Content-Type": "application/json" },
    });
  }
}
