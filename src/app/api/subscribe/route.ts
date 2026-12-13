import { NextResponse } from "next/server";

/**
 * Newsletter signup. No email provider is bundled (that would be a paid service):
 * set NEWSLETTER_WEBHOOK_URL to any endpoint that accepts JSON { email, source }:
 * a Zapier/Make hook, a Google Apps Script web app, or later your ESP's API.
 */
export async function POST(req: Request) {
  let email = "";
  try {
    email = String((await req.json()).email ?? "").trim().toLowerCase();
  } catch {}
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) || email.length > 254) {
    return NextResponse.json({ error: "Enter a valid email address." }, { status: 400 });
  }
  const hook = process.env.NEWSLETTER_WEBHOOK_URL;
  if (!hook) {
    return NextResponse.json({ error: "Signups open soon. Check back shortly." }, { status: 503 });
  }
  try {
    const r = await fetch(hook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, source: "forme-site", at: new Date().toISOString() }),
    });
    if (!r.ok) throw new Error(String(r.status));
    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("newsletter webhook failed", e);
    return NextResponse.json({ error: "Something went wrong. Please try again." }, { status: 502 });
  }
}
