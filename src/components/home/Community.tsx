"use client";

import Image from "next/image";
import { useState } from "react";

/** "Join the FORME community" signup. Background photo is PLACEHOLDER. */
export function Community() {
  const [state, setState] = useState<{ kind: "idle" | "busy" | "ok" | "err"; msg?: string }>({ kind: "idle" });
  return (
    <section aria-labelledby="community-h" className="relative overflow-hidden bg-[#3b3631]">
      <Image src="/images/lifestyle/community.webp" alt="" fill sizes="100vw" className="object-cover" />
      <div aria-hidden className="absolute inset-0 bg-black/35" />
      <div className="on-photo relative mx-auto flex max-w-xl flex-col items-center px-6 py-12 text-center sm:py-14">
        <h2 id="community-h" className="label text-base sm:text-lg">Join the FORME community</h2>
        <p className="mt-2 text-sm text-white/85">Get exclusive offers, new arrivals, and wellness tips.</p>
        {state.kind === "ok" ? (
          <p role="status" className="mt-6 text-sm">You&rsquo;re in. Watch your inbox.</p>
        ) : (
          <form
            className="mt-6 flex w-full max-w-md"
            onSubmit={async (e) => {
              e.preventDefault();
              const email = String(new FormData(e.currentTarget).get("email") ?? "");
              setState({ kind: "busy" });
              try {
                const r = await fetch("/api/subscribe", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email }) });
                const d = await r.json();
                setState(r.ok ? { kind: "ok" } : { kind: "err", msg: d.error });
              } catch {
                setState({ kind: "err", msg: "Something went wrong. Please try again." });
              }
            }}
          >
            <label htmlFor="community-email" className="sr-only">Email address</label>
            <input
              id="community-email"
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder="Enter your email address"
              className="min-w-0 flex-1 border border-white/70 bg-black/10 px-4 py-3 text-[16px] text-white placeholder:text-white/80 focus:bg-black/25 focus:outline-none sm:text-sm"
            />
            <button type="submit" disabled={state.kind === "busy"} className="pill pill-light rounded-none px-5 disabled:opacity-70">
              {state.kind === "busy" ? "…" : "Subscribe"}
            </button>
          </form>
        )}
        {state.kind === "err" && <p role="alert" className="mt-3 text-xs text-white/90">{state.msg}</p>}
      </div>
    </section>
  );
}
