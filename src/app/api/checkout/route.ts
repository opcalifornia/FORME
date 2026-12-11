import { NextResponse } from "next/server";
import Stripe from "stripe";
import { FREE_SHIPPING_THRESHOLD, SHIPPING, getProduct, productImage } from "@/lib/products";
import { site } from "@/lib/site";

type Line = { slug: string; size: string; color: string; qty: number };

export async function POST(req: Request) {
  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) {
    return NextResponse.json({ error: "Checkout isn't configured yet (missing STRIPE_SECRET_KEY)." }, { status: 503 });
  }

  let lines: Line[];
  try {
    ({ lines } = await req.json());
    if (!Array.isArray(lines) || lines.length === 0 || lines.length > 50) throw new Error();
  } catch {
    return NextResponse.json({ error: "Your bag is empty." }, { status: 400 });
  }

  // Never trust client prices: rebuild every line from the catalog.
  const line_items: Stripe.Checkout.SessionCreateParams.LineItem[] = [];
  for (const l of lines) {
    const p = getProduct(String(l.slug));
    const qty = Math.floor(Number(l.qty));
    if (!p || !p.sizes.includes(l.size) || !p.colors.some((c) => c.name === l.color) || !(qty >= 1 && qty <= 10)) {
      return NextResponse.json({ error: "An item in your bag is no longer available." }, { status: 400 });
    }
    line_items.push({
      quantity: qty,
      price_data: {
        currency: p.currency,
        unit_amount: p.price,
        product_data: {
          name: p.name,
          description: `${l.color} / ${l.size}`,
          images: [new URL(productImage(p, p.colors.find((c) => c.name === l.color)?.slug), site.url).toString()].filter((u) => u.startsWith("https://")),
          metadata: { slug: p.slug, size: l.size, color: l.color },
        },
      },
    });
  }

  const subtotal = line_items.reduce((n, li) => n + (li.price_data?.unit_amount ?? 0) * (li.quantity ?? 1), 0);
  const free = subtotal >= FREE_SHIPPING_THRESHOLD;
  const rate = (name: string, amount: number, min: number, max: number): Stripe.Checkout.SessionCreateParams.ShippingOption => ({
    shipping_rate_data: {
      type: "fixed_amount",
      display_name: name,
      fixed_amount: { amount, currency: "usd" },
      delivery_estimate: { minimum: { unit: "business_day", value: min }, maximum: { unit: "business_day", value: max } },
    },
  });

  const origin = req.headers.get("origin") || site.url;
  const stripe = new Stripe(key);
  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      line_items,
      shipping_address_collection: { allowed_countries: ["US", "CA"] },
      shipping_options: [
        rate(free ? "Free standard shipping" : "Standard shipping", free ? 0 : SHIPPING.standard, 3, 5),
        rate("Express shipping", SHIPPING.express, 1, 2),
      ],
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
    });
    return NextResponse.json({ url: session.url });
  } catch (e) {
    console.error("stripe checkout error", e);
    return NextResponse.json({ error: "Checkout is unavailable right now. Please try again." }, { status: 502 });
  }
}
