"use client";

import { useEffect, useRef, useState } from "react";
import { SITE } from "@/lib/data";
import { Icon } from "./Icon";

function CountUp({ to }: { to: number }) {
  const [n, setN] = useState(to);
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        const t0 = performance.now();
        const tick = (now: number) => {
          const p = Math.min((now - t0) / 1600, 1);
          setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
          if (p < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [to]);

  return <span className="stat-num" ref={ref}>{n}</span>;
}

/* Stats band per brief §5: 150 Beds · 24×7 Emergency, ICU & ambulance · Cath Lab · BMT Unit */
export default function Stats() {
  return (
    <section className="stats" aria-label="Amartya at a glance">
      <div className="container stats-grid">
        <div className="stat"><CountUp to={SITE.beds} /><span className="stat-label">Beds</span></div>
        <div className="stat"><span className="stat-num">24×7</span><span className="stat-label">Emergency, ICU &amp; Ambulance</span></div>
        <div className="stat"><span className="stat-icon"><Icon id="heart" /></span><span className="stat-label">Modern Cath Lab</span></div>
        <div className="stat"><span className="stat-icon"><Icon id="shield" /></span><span className="stat-label">BMT Unit</span></div>
      </div>
    </section>
  );
}
