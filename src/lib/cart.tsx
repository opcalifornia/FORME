"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useReducer, useState, type ReactNode } from "react";
import { getProduct } from "@/lib/products";

export type CartLine = { slug: string; size: string; color: string; qty: number };
type State = { lines: CartLine[] };
type Action =
  | { type: "add"; line: CartLine }
  | { type: "qty"; key: string; qty: number }
  | { type: "remove"; key: string }
  | { type: "clear" }
  | { type: "hydrate"; lines: CartLine[] };

export const lineKey = (l: Pick<CartLine, "slug" | "size" | "color">) => `${l.slug}|${l.size}|${l.color}`;
const STORAGE = "forme.cart.v1";

function reducer(s: State, a: Action): State {
  switch (a.type) {
    case "add": {
      const k = lineKey(a.line);
      const hit = s.lines.find((l) => lineKey(l) === k);
      return {
        lines: hit
          ? s.lines.map((l) => (lineKey(l) === k ? { ...l, qty: Math.min(10, l.qty + a.line.qty) } : l))
          : [...s.lines, a.line],
      };
    }
    case "qty":
      return {
        lines: s.lines
          .map((l) => (lineKey(l) === a.key ? { ...l, qty: Math.max(0, Math.min(10, a.qty)) } : l))
          .filter((l) => l.qty > 0),
      };
    case "remove":
      return { lines: s.lines.filter((l) => lineKey(l) !== a.key) };
    case "clear":
      return { lines: [] };
    case "hydrate":
      // Drop anything that no longer exists in the catalog.
      return { lines: a.lines.filter((l) => getProduct(l.slug)) };
  }
}

type Ctx = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  open: boolean;
  setOpen: (o: boolean) => void;
  add: (line: CartLine) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
};

const CartContext = createContext<Ctx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(reducer, { lines: [] });
  const [open, setOpen] = useState(false);
  const [hydrated, setHydrated] = useState(false);

  // Local state, persisted to localStorage so a refresh doesn't empty the bag.
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE);
      if (raw) dispatch({ type: "hydrate", lines: JSON.parse(raw) });
    } catch {}
    setHydrated(true);
  }, []);
  useEffect(() => {
    if (hydrated) localStorage.setItem(STORAGE, JSON.stringify(state.lines));
  }, [state.lines, hydrated]);

  const add = useCallback((line: CartLine) => {
    dispatch({ type: "add", line });
    setOpen(true);
  }, []);
  const setQty = useCallback((key: string, qty: number) => dispatch({ type: "qty", key, qty }), []);
  const remove = useCallback((key: string) => dispatch({ type: "remove", key }), []);
  const clear = useCallback(() => dispatch({ type: "clear" }), []);

  const value = useMemo<Ctx>(() => {
    const count = state.lines.reduce((n, l) => n + l.qty, 0);
    const subtotal = state.lines.reduce((n, l) => n + (getProduct(l.slug)?.price ?? 0) * l.qty, 0);
    return { lines: state.lines, count, subtotal, open, setOpen, add, setQty, remove, clear };
  }, [state.lines, open, add, setQty, remove, clear]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const c = useContext(CartContext);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}
