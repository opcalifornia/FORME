"use client";

import { useState } from "react";

/**
 * No email provider (that would be a paid service): the form composes a message in the
 * visitor's own mail app, addressed to NEXT_PUBLIC_CONTACT_EMAIL.
 */
export function ContactForm({ to }: { to: string | undefined }) {
  const [sent, setSent] = useState(false);
  const field = "mt-2 w-full rounded-lg bg-white/[0.04] px-4 py-3 text-sm text-chrome ring-1 ring-inset ring-white/10 placeholder:text-white/25 focus:outline-none focus:ring-white/40";
  return (
    <form
      className="space-y-5"
      onSubmit={(e) => {
        e.preventDefault();
        if (!to) return;
        const f = new FormData(e.currentTarget);
        const subject = encodeURIComponent(`[FORME] ${f.get("topic")} from ${f.get("name")}`);
        const body = encodeURIComponent(`${f.get("message")}\n\n${f.get("name")} <${f.get("email")}>`);
        window.location.href = `mailto:${to}?subject=${subject}&body=${body}`;
        setSent(true);
      }}
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <label className="block">
          <span className="eyebrow">Name</span>
          <input name="name" required autoComplete="name" className={field} />
        </label>
        <label className="block">
          <span className="eyebrow">Email</span>
          <input name="email" type="email" required autoComplete="email" className={field} />
        </label>
      </div>
      <label className="block">
        <span className="eyebrow">Topic</span>
        <select name="topic" className={field} defaultValue="Order">
          <option>Order</option>
          <option>Returns</option>
          <option>Sizing</option>
          <option>Wholesale</option>
          <option>Other</option>
        </select>
      </label>
      <label className="block">
        <span className="eyebrow">Message</span>
        <textarea name="message" required rows={5} className={field} />
      </label>
      <button type="submit" className="pill w-full sm:w-auto" disabled={!to}>
        Send message
      </button>
      {!to && <p className="text-xs text-ash">Contact email not configured (set NEXT_PUBLIC_CONTACT_EMAIL).</p>}
      {sent && <p role="status" className="text-xs text-silver">Your mail app should open with the message ready to send.</p>}
    </form>
  );
}
