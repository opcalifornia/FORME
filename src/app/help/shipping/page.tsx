import type { Metadata } from "next";
import { FREE_SHIPPING_THRESHOLD, SHIPPING, formatPrice } from "@/lib/products";
import { Prose } from "../Prose";

export const metadata: Metadata = { title: "Shipping & Delivery", alternates: { canonical: "/help/shipping" } };

export default function Shipping() {
  return (
    <Prose title="Shipping & Delivery">
      <p>We ship to the United States and Canada. Orders placed before 1pm ET on business days usually leave our warehouse the same day.</p>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-left">
          <thead className="eyebrow"><tr><th className="pb-3 font-normal">Method</th><th className="pb-3 font-normal">Delivery</th><th className="pb-3 font-normal">Cost</th></tr></thead>
          <tbody className="divide-y divide-white/10 text-chrome/90">
            <tr><td className="py-3">Standard</td><td className="py-3">3–5 business days</td><td className="py-3">{formatPrice(SHIPPING.standard)} · Free over {formatPrice(FREE_SHIPPING_THRESHOLD)}</td></tr>
            <tr><td className="py-3">Express</td><td className="py-3">1–2 business days</td><td className="py-3">{formatPrice(SHIPPING.express)}</td></tr>
          </tbody>
        </table>
      </div>
      <h2>Tracking</h2>
      <p>Once your order ships you&rsquo;ll get an email with a tracking link. Most orders show movement within 24 hours.</p>
      <h2>Duties &amp; taxes</h2>
      <p>Sales tax is calculated at checkout. Orders to Canada may be subject to import duties collected by the carrier.</p>
    </Prose>
  );
}
