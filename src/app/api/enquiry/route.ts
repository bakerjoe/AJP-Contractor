import { NextResponse } from "next/server";

/**
 * Enquiry endpoint. Currently validates the payload and logs it server-side.
 *
 * TODO (when a backend is chosen): forward to an email/CRM service
 * (e.g. Resend, SendGrid, or a Google Sheet/webhook), handle multipart photo
 * uploads, and add spam protection (honeypot / rate limiting / captcha).
 */
export async function POST(request: Request) {
  let data: Record<string, unknown>;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }

  const name = String(data.name ?? "").trim();
  const phone = String(data.phone ?? "").trim();
  const email = String(data.email ?? "").trim();
  const postcode = String(data.postcode ?? "").trim();

  if (!name || !postcode || (!phone && !email)) {
    return NextResponse.json(
      { error: "Missing required fields" },
      { status: 422 },
    );
  }

  // Placeholder for real delivery — visible in the server logs during dev.
  console.info("New enquiry received:", data);

  return NextResponse.json({ ok: true });
}
