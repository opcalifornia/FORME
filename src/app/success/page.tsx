import type { Metadata } from "next";
import Link from "next/link";
import Stripe from "stripe";
import { ClearCart } from "@/components/ClearCart";

export const metadata: Metadata = { title: "Order confirmed", robots: { index: false } };

export default async function SuccessPage({ searchParams }: { searchParams: Promise<{ session_id?: string }> }) {
  const { session_id } = await searchParams;
  let email: string | null = null;
  let paid = false;
  if (session_id && process.env.STRIPE_SECRET_KEY) {
    try {
      const s = await new Stripe(process.env.STRIPE_SECRET_KEY).checkout.sessions.retrieve(session_id);
      paid = s.payment_status === "paid";
      email = s.customer_details?.email ?? null;
    } catch {}
  }
  return (
    <div className="flex min-h-[80svh] flex-col items-center justify-center px-6 pt-14 text-center">
      {paid && <ClearCart />}
      <p className="eyebrow">{paid ? "Order confirmed" : "Thank you"}</p>
      <h1 className="display metal mt-4 text-4xl sm:text-6xl">You&rsquo;re in.</h1>
      <p className="mt-6 max-w-sm text-sm text-ash">
        {email ? `A receipt is on its way to ${email}.` : "Your order has been received."} Now go move better.
      </p>
      <Link href="/shop" className="pill mt-10">Keep shopping</Link>
    </div>
  );
}
