"use client";

import { useCallback, useSyncExternalStore } from "react";

/**
 * Tiny persisted list of product slugs (wishlist, recently viewed), synced across
 * components and tabs. No account or backend needed.
 */
const listeners = new Map<string, Set<() => void>>();
const cache = new Map<string, string[]>();
const EMPTY: string[] = [];

function read(key: string): string[] {
  if (!cache.has(key)) {
    try {
      const v = JSON.parse(localStorage.getItem(key) || "[]");
      cache.set(key, Array.isArray(v) ? v.filter((x) => typeof x === "string") : []);
    } catch {
      cache.set(key, []);
    }
  }
  return cache.get(key)!;
}

function write(key: string, list: string[]) {
  cache.set(key, list);
  try {
    localStorage.setItem(key, JSON.stringify(list));
  } catch {}
  listeners.get(key)?.forEach((l) => l());
}

if (typeof window !== "undefined") {
  window.addEventListener("storage", (e) => {
    if (e.key && listeners.has(e.key)) {
      cache.delete(e.key);
      listeners.get(e.key)!.forEach((l) => l());
    }
  });
}

export function useLocalList(key: string) {
  const subscribe = useCallback(
    (cb: () => void) => {
      if (!listeners.has(key)) listeners.set(key, new Set());
      listeners.get(key)!.add(cb);
      return () => listeners.get(key)!.delete(cb);
    },
    [key],
  );
  const list = useSyncExternalStore(subscribe, () => read(key), () => EMPTY);
  const set = useCallback((fn: (l: string[]) => string[]) => write(key, fn(read(key))), [key]);
  return [list, set] as const;
}

export function useWishlist() {
  const [list, set] = useLocalList("forme.wishlist.v1");
  const has = (slug: string) => list.includes(slug);
  const toggle = (slug: string) => set((l) => (l.includes(slug) ? l.filter((s) => s !== slug) : [slug, ...l]));
  return { list, has, toggle };
}

export function useRecentlyViewed() {
  const [list, set] = useLocalList("forme.recent.v1");
  const push = useCallback((slug: string) => set((l) => [slug, ...l.filter((s) => s !== slug)].slice(0, 12)), [set]);
  return { list, push };
}
