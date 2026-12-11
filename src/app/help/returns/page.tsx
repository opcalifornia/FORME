import type { Metadata } from "next";
import Link from "next/link";
import { RETURN_DAYS } from "@/lib/products";
import { Prose } from "../Prose";

export const metadata: Metadata = { title: "Returns & Exchanges", alternates: { canonical: "/help/returns" } };

export default function Returns() {
  return (
    <Prose title="Returns & Exchanges">
      <p><strong>Free returns within {RETURN_DAYS} days</strong> of delivery on unworn, unwashed items with tags attached.</p>
      <h2>How to return</h2>
      <ul>
        <li>Email us from the <Link href="/contact">contact page</Link> with your order number and the items you&rsquo;re returning.</li>
        <li>We&rsquo;ll send a prepaid return label within one business day.</li>
        <li>Pack the items, attach the label and drop it with the carrier.</li>
      </ul>
      <h2>Refunds</h2>
      <p>Refunds go back to your original payment method within 5–7 business days of the return reaching us.</p>
      <h2>Exchanges</h2>
      <p>Need a different size? Return the original and place a new order. It&rsquo;s the fastest way to get the right fit, and our <Link href="/help/size-guide">size guide</Link> can help you choose.</p>
      <h2>Final sale</h2>
      <p>Socks and items marked final sale can&rsquo;t be returned for hygiene reasons.</p>
    </Prose>
  );
}
