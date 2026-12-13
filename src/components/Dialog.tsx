"use client";

import { useEffect, useRef, type ReactNode } from "react";

/**
 * Minimal accessible overlay: focus moves in on open, Tab is trapped, Esc closes,
 * focus returns to the opener, page scroll is locked. Kept mounted for exit transitions.
 */
export function Dialog({
  open,
  onClose,
  label,
  children,
  className = "",
  side = "full",
}: {
  open: boolean;
  onClose: () => void;
  label: string;
  children: ReactNode;
  className?: string;
  side?: "full" | "right";
}) {
  const ref = useRef<HTMLDivElement>(null);
  // Latest onClose without re-running the open/close effect: callers pass inline
  // arrows, and re-running would yank focus back to the opener on every render.
  const close = useRef(onClose);
  useEffect(() => {
    close.current = onClose;
  });

  useEffect(() => {
    if (!open) return;
    const opener = document.activeElement as HTMLElement | null;
    const el = ref.current!;
    const focusables = () =>
      Array.from(
        el.querySelectorAll<HTMLElement>('a[href],button:not([disabled]),input,select,textarea,[tabindex]:not([tabindex="-1"])'),
      );
    // two frames: let the panel become visible before moving focus into it
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => (el.querySelector<HTMLElement>("[data-autofocus]") ?? focusables()[0] ?? el).focus());
    });
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close.current();
      if (e.key !== "Tab") return;
      const f = focusables();
      if (!f.length) return;
      const first = f[0];
      const last = f[f.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      cancelAnimationFrame(raf);
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = prev;
      opener?.focus?.();
    };
  }, [open]);

  return (
    <div
      // visible at once on open (hidden elements can't take focus); stay visible through the exit animation
      className={`fixed inset-0 z-50 overflow-hidden transition-[visibility] ${open ? "visible duration-0" : "invisible duration-500"}`}
      aria-hidden={!open}
    >
      <div
        className={`absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity duration-500 ${open ? "opacity-100" : "opacity-0"}`}
        onClick={() => close.current()}
      />
      <div
        ref={ref}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        tabIndex={-1}
        className={`absolute bg-ink outline-none transition-transform duration-500 ease-out-expo ${
          side === "right"
            ? `inset-y-0 right-0 w-full max-w-md border-l border-black/10 ${open ? "translate-x-0" : "translate-x-full"}`
            : `inset-0 ${open ? "translate-y-0" : "-translate-y-full"}`
        } ${className}`}
      >
        {children}
      </div>
    </div>
  );
}
