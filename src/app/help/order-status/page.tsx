import type { Metadata } from "next";
import Link from "next/link";
import { Prose } from "../Prose";

export const metadata: Metadata = { title: "Order Status", alternates: { canonical: "/help/order-status" } };

export default function OrderStatus() {
  return (
    <Prose title="Order Status">
      <p>Every order gets a confirmation email with your receipt and order number as soon as payment goes through.</p>
      <h2>Where&rsquo;s my order?</h2>
      <ul>
        <li><strong>Processing:</strong> usually same day for orders placed before 1pm ET.</li>
        <li><strong>Shipped:</strong> you&rsquo;ll get a second email with your tracking link.</li>
        <li><strong>Delivered:</strong> the carrier confirms delivery in your tracking page.</li>
      </ul>
      <h2>Need to change or cancel?</h2>
      <p>We can change an order before it ships. <Link href="/contact">Contact us</Link> with your order number as soon as possible.</p>
      <h2>Didn&rsquo;t get a confirmation?</h2>
      <p>Check your spam folder for an email from our payment processor, Stripe. Still nothing? <Link href="/contact">Get in touch</Link> and we&rsquo;ll look it up.</p>
    </Prose>
  );
}
