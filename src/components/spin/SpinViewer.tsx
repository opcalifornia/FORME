"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import { frameUrl } from "@/lib/products";
import { useReducedMotion } from "@/lib/useReducedMotion";
import { nearestFrame, useFrameSequence } from "./useFrameSequence";

export type SpinViewerProps = {
  /** Folder under /public holding 001.webp … NNN.webp, e.g. "/spins/cap" */
  folder: string;
  frames?: number;
  /** Accessible name of the product shown */
  alt: string;
  /**
   * scroll: frame is scrubbed by scroll position through `trigger`
   * drag:   user drags / uses arrow keys; idles with a slow auto-rotate
   */
  mode?: "scroll" | "drag";
  /** Element whose scroll progress drives the spin (scroll mode). Defaults to the viewer itself. */
  trigger?: RefObject<HTMLElement | null>;
  start?: string;
  end?: string;
  /** Full turns over the scroll distance */
  rotations?: number;
  reflection?: boolean;
  /** First frame is the LCP image: fetch it with high priority */
  priority?: boolean;
  className?: string;
};

/**
 * Where the product's lowest opaque pixel sits, as a fraction of the square stage height
 * (accounting for object-fit: contain). Lets the floor reflection meet the product
 * whatever padding the renders have. One-time, on a 64px thumbnail.
 */
function measureBottom(img: HTMLImageElement): number {
  const N = 64;
  const c = document.createElement("canvas");
  c.width = c.height = N;
  const ctx = c.getContext("2d", { willReadFrequently: true });
  if (!ctx || !img.naturalWidth) return 1;
  const s = Math.min(N / img.naturalWidth, N / img.naturalHeight);
  const w = img.naturalWidth * s, h = img.naturalHeight * s;
  ctx.drawImage(img, (N - w) / 2, (N - h) / 2, w, h);
  const d = ctx.getImageData(0, 0, N, N).data;
  for (let y = N - 1; y >= 0; y--)
    for (let x = 0; x < N; x++) {
      const k = (y * N + x) * 4;
      // opaque and not near-black (handles renders on black, not just transparent ones)
      if (d[k + 3] > 24 && d[k] + d[k + 1] + d[k + 2] > 30) return (y + 1) / N;
    }
  return 1;
}

const DPR_CAP = 2; // iPhones are 3x; 2x is visually identical for soft product shots and 44% fewer pixels

export function SpinViewer({
  folder,
  frames: count = 48,
  alt,
  mode = "scroll",
  trigger,
  start = "top top",
  end = "bottom bottom",
  rotations = 1,
  reflection = true,
  priority = false,
  className = "",
}: SpinViewerProps) {
  const reduced = useReducedMotion();
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reflRef = useRef<HTMLCanvasElement>(null);
  const [near, setNear] = useState(false); // within a viewport of the screen
  const [painted, setPainted] = useState(false); // canvas has replaced the poster <img>
  const paintedRef = useRef(false);
  const current = useRef(0);
  const drawnSrc = useRef<unknown>(null);
  const [angle, setAngle] = useState(0);
  const [gap, setGap] = useState(0); // empty space under the product, fraction of stage
  const posterRef = useRef<HTMLImageElement>(null);
  // SSR'd poster may finish loading before hydration (onLoad never fires): measure here too.
  useEffect(() => {
    const img = posterRef.current;
    if (reflection && img?.complete && img.naturalWidth) setGap(Math.max(0, 1 - measureBottom(img)));
  }, [reflection, folder]);

  // Reduced motion + scroll mode: never fetch more than the poster frame.
  const animate = !(reduced && mode === "scroll");
  const { frames, loaded } = useFrameSequence(folder, count, near && animate);

  // Start loading when the viewer is within one screen of the viewport.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: "100% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Keep canvas backing stores matched to CSS size × DPR.
  useEffect(() => {
    const el = wrapRef.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio || 1, DPR_CAP);
      for (const c of [canvasRef.current, reflRef.current]) {
        if (!c) continue;
        const w = Math.round(c.clientWidth * dpr);
        const h = Math.round(c.clientHeight * dpr);
        if (c.width !== w || c.height !== h) {
          c.width = w;
          c.height = h;
        }
      }
      drawnSrc.current = null; // resize clears canvas → force a redraw
      draw(current.current);
    });
    ro.observe(el);
    return () => ro.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const draw = useCallback(
    (i: number) => {
      current.current = i;
      const f = nearestFrame(frames.current, i, count);
      if (!f || f === drawnSrc.current) return; // nothing new to paint
      drawnSrc.current = f;
      for (const c of [canvasRef.current, reflRef.current]) {
        const ctx = c?.getContext("2d");
        if (!c || !ctx) continue;
        // object-fit: contain
        const s = Math.min(c.width / f.width, c.height / f.height);
        const w = f.width * s;
        const h = f.height * s;
        ctx.clearRect(0, 0, c.width, c.height);
        ctx.drawImage(f, (c.width - w) / 2, (c.height - h) / 2, w, h);
      }
      if (!paintedRef.current) {
        paintedRef.current = true;
        setPainted(true);
      }
    },
    [count, frames],
  );

  // A better (nearer) frame may have just arrived: repaint the current index.
  useEffect(() => {
    if (loaded > 0) draw(current.current);
  }, [loaded, draw]);

  // ── Scroll mode: GSAP ScrollTrigger scrubs a proxy value; we paint on change only.
  useEffect(() => {
    if (mode !== "scroll" || !animate || !near) return;
    let kill = () => {};
    let cancelled = false;
    (async () => {
      const [{ gsap }, { ScrollTrigger }] = await Promise.all([import("gsap"), import("gsap/ScrollTrigger")]);
      if (cancelled) return;
      gsap.registerPlugin(ScrollTrigger);
      const proxy = { f: 0 };
      const total = count * rotations - 1;
      const tween = gsap.to(proxy, {
        f: total,
        ease: "none",
        scrollTrigger: {
          trigger: trigger?.current ?? wrapRef.current,
          start,
          end,
          scrub: 0.5, // short smoothing: feels weighted, never laggy
        },
        onUpdate: () => draw(Math.round(proxy.f) % count),
      });
      kill = () => {
        tween.scrollTrigger?.kill();
        tween.kill();
      };
    })();
    return () => {
      cancelled = true;
      kill();
    };
  }, [mode, animate, near, count, rotations, start, end, trigger, draw]);

  // ── Drag mode: pointer + keyboard, with idle auto-rotate (disabled for reduced motion).
  const dragging = useRef<{ x: number; f: number } | null>(null);
  const interacted = useRef(false);
  useEffect(() => {
    if (mode !== "drag" || reduced || !near) return;
    let raf = 0;
    let last = performance.now();
    let acc = 0;
    const tick = (t: number) => {
      if (!interacted.current && !document.hidden) {
        acc += (t - last) / 1000;
        const step = 1 / 12; // 12 fps idle turn: calm, cheap
        if (acc >= step) {
          acc = 0;
          const i = (current.current + 1) % count;
          draw(i);
        }
      }
      last = t;
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode, reduced, near, count, draw]);

  const setFrame = (i: number) => {
    const n = ((Math.round(i) % count) + count) % count;
    draw(n);
    setAngle(Math.round((n / count) * 360));
  };

  const dragProps =
    mode === "drag"
      ? {
          role: "slider",
          tabIndex: 0,
          "aria-label": `Rotate ${alt}`,
          "aria-roledescription": "360° viewer",
          "aria-valuemin": 0,
          "aria-valuemax": 359,
          "aria-valuenow": angle,
          "aria-valuetext": `${angle} degrees`,
          onPointerDown: (e: React.PointerEvent) => {
            interacted.current = true;
            dragging.current = { x: e.clientX, f: current.current };
            (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
          },
          onPointerMove: (e: React.PointerEvent) => {
            const d = dragging.current;
            if (!d) return;
            const w = wrapRef.current?.clientWidth || 300;
            // One full drag across the viewer ≈ one full turn.
            setFrame(d.f - ((e.clientX - d.x) / w) * count);
          },
          onPointerUp: () => (dragging.current = null),
          onPointerCancel: () => (dragging.current = null),
          onKeyDown: (e: React.KeyboardEvent) => {
            const delta = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
            if (!delta) return;
            e.preventDefault();
            interacted.current = true;
            setFrame(current.current + delta * 2);
          },
        }
      : { role: "img", "aria-label": alt };

  const poster = frameUrl(folder, 0);

  return (
    <div className={`relative select-none ${className}`}>
      <div
        ref={wrapRef}
        {...dragProps}
        className={`relative aspect-square w-full ${
          mode === "drag" ? "cursor-grab touch-pan-y active:cursor-grabbing focus-visible:outline focus-visible:outline-1 focus-visible:outline-white/40" : ""
        }`}
      >
        {/* Poster: paints instantly (server-rendered), is the LCP element, and is the reduced-motion fallback. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          ref={posterRef}
          src={poster}
          alt=""
          aria-hidden
          draggable={false}
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={(e) => reflection && setGap(Math.max(0, 1 - measureBottom(e.currentTarget)))}
          className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-300 ${painted ? "opacity-0" : "opacity-100"}`}
        />
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
      </div>

      {reflection && (
        <div
          aria-hidden
          className="spin-reflection pointer-events-none relative aspect-[1/0.42] w-full overflow-hidden"
          style={{ marginTop: `${-gap * 100}%` }}
        >
          <div
            className="absolute inset-x-0 top-0 aspect-square w-full"
            style={{ transform: `translateY(${-gap * 100}%) scaleY(-1)` }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={poster}
              alt=""
              draggable={false}
              loading={priority ? "eager" : "lazy"}
              decoding="async"
              className={`absolute inset-0 h-full w-full object-contain ${painted ? "opacity-0" : "opacity-100"}`}
            />
            <canvas ref={reflRef} className="absolute inset-0 h-full w-full" />
          </div>
        </div>
      )}
    </div>
  );
}
