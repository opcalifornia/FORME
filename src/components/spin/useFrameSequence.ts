"use client";

import { useEffect, useRef, useState } from "react";
import { frameUrl } from "@/lib/products";

type Frame = ImageBitmap | HTMLImageElement;

/**
 * Coarse-to-fine load order: 0, 24, 12, 36, 6, 18, ... so the full rotation is
 * roughly scrubbable after only a handful of requests, then fills in.
 */
export function progressiveOrder(n: number): number[] {
  const order: number[] = [];
  const seen = new Set<number>();
  for (let step = Math.pow(2, Math.floor(Math.log2(n))); step >= 1; step = step / 2) {
    for (let i = 0; i < n; i += step) {
      const k = Math.floor(i);
      if (!seen.has(k)) {
        seen.add(k);
        order.push(k);
      }
    }
  }
  return order;
}

async function loadFrame(url: string, signal: AbortSignal): Promise<Frame> {
  // createImageBitmap decodes off the main thread: no decode jank while scrubbing.
  if (typeof createImageBitmap === "function") {
    const res = await fetch(url, { signal });
    if (!res.ok) throw new Error(`${res.status} ${url}`);
    return createImageBitmap(await res.blob());
  }
  const img = new Image();
  img.decoding = "async";
  img.src = url;
  await img.decode();
  return img;
}

/**
 * Loads `count` frames from `folder` progressively once `enabled` becomes true.
 * Returns a stable ref to the sparse frame array plus a loaded counter
 * (state, so consumers can redraw when a better frame arrives).
 */
export function useFrameSequence(folder: string, count: number, enabled: boolean) {
  const frames = useRef<(Frame | undefined)[]>([]);
  const [loaded, setLoaded] = useState(0);

  useEffect(() => {
    if (!enabled) return;
    frames.current = new Array(count);
    setLoaded(0);
    const ctrl = new AbortController();
    const order = progressiveOrder(count);
    let next = 0;
    let done = 0;
    // Few parallel requests: keeps the network free for the rest of the page on mobile.
    const CONCURRENCY = 4;

    const worker = async () => {
      while (next < order.length && !ctrl.signal.aborted) {
        const i = order[next++];
        try {
          frames.current[i] = await loadFrame(frameUrl(folder, i), ctrl.signal);
          done++;
          // Batch React updates: every frame early on, then every 4th.
          if (done < 8 || done % 4 === 0 || done === count) setLoaded(done);
        } catch {
          /* missing frame: viewer falls back to nearest loaded */
        }
      }
    };
    for (let w = 0; w < CONCURRENCY; w++) void worker();

    return () => {
      ctrl.abort();
      frames.current.forEach((f) => f && "close" in f && f.close());
      frames.current = [];
    };
  }, [folder, count, enabled]);

  return { frames, loaded };
}

/** Nearest loaded frame to `i`, searching outward (wraps around the turntable). */
export function nearestFrame(frames: (Frame | undefined)[], i: number, count: number): Frame | undefined {
  if (frames[i]) return frames[i];
  for (let d = 1; d < count / 2 + 1; d++) {
    const a = frames[(i + d) % count];
    if (a) return a;
    const b = frames[(i - d + count) % count];
    if (b) return b;
  }
  return undefined;
}
