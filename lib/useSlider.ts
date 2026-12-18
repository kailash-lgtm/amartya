"use client";

import { useCallback, useEffect, useRef, useState, type FocusEvent, type PointerEvent } from "react";

/* Auto-advancing slider. Timing is driven by the CSS progress bar:
   the active bar's animationend calls next(). Hover/focus, hidden tab
   and off-screen pause the bar via classes on the root. */
/* startDelay: ms, or "intro" to start when the page intro finishes */
export function useSlider<T extends HTMLElement>(count: number, startDelay: number | "intro" = 0) {
  const [index, setIndex] = useState(-1);
  const [cycle, setCycle] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [offscreen, setOffscreen] = useState(false);
  const rootRef = useRef<T>(null);
  const x0 = useRef<number | null>(null);

  const go = useCallback(
    (n: number) => {
      setIndex(((n % count) + count) % count);
      setCycle((c) => c + 1);
    },
    [count],
  );

  useEffect(() => {
    if (startDelay !== "intro") {
      const t = window.setTimeout(() => go(0), startDelay);
      return () => window.clearTimeout(t);
    }
    let started = false;
    const start = () => {
      if (started) return;
      started = true;
      go(0);
    };
    if (document.body.classList.contains("intro-done")) {
      const t = window.setTimeout(start, 100);
      return () => window.clearTimeout(t);
    }
    window.addEventListener("intro:done", start);
    const fallback = window.setTimeout(start, 4000);
    return () => {
      window.removeEventListener("intro:done", start);
      window.clearTimeout(fallback);
    };
  }, [go, startDelay]);

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setOffscreen(!e.isIntersecting));
    io.observe(el);
    const onVis = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);

  const next = useCallback(() => go(index + 1), [go, index]);
  const prev = useCallback(() => go(index - 1), [go, index]);

  const pauseClass = `${hovered || hidden ? "is-paused" : ""} ${offscreen ? "is-offscreen" : ""}`.trim();

  const handlers = {
    onMouseEnter: () => setHovered(true),
    onMouseLeave: () => setHovered(false),
    onFocus: () => setHovered(true),
    onBlur: (e: FocusEvent<T>) => {
      if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setHovered(false);
    },
    onPointerDown: (e: PointerEvent<T>) => {
      x0.current = e.clientX;
    },
    onPointerUp: (e: PointerEvent<T>) => {
      if (x0.current === null) return;
      const dx = e.clientX - x0.current;
      x0.current = null;
      if (Math.abs(dx) > 50) go(index + (dx < 0 ? 1 : -1));
    },
  };

  /* Props for each tab's progress bar */
  const barKey = (k: number) => (k === index ? `on-${cycle}` : `off-${k}`);
  const onBarEnd = (k: number) => () => {
    if (k === index) next();
  };

  return { index, go, next, prev, rootRef, handlers, pauseClass, barKey, onBarEnd };
}
