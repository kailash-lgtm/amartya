"use client";

import Link from "next/link";
import type { CSSProperties, PointerEvent, ReactNode } from "react";
import { ART, SITE, type ArtId } from "@/lib/data";
import { useSlider } from "@/lib/useSlider";
import { useBooking } from "./BookingContext";
import { Icon, type IconId } from "./Icon";

const d = (n: number) => ({ "--d": n }) as CSSProperties;

function Art({ id }: { id: ArtId }) {
  const art = ART[id];
  return (
    <div className="hs-art" aria-hidden="true">
      <div className="rings"><i /><i /><i /></div>
      <svg className="art-svg" viewBox="0 0 24 24">
        {art.paths.map((p) => <path key={p} pathLength={1} d={p} />)}
        <path pathLength={1} className="accent" d={art.accent} />
      </svg>
    </div>
  );
}

/* Feature chips that float around the "beds" medallion: [icon, title, sub] */
const AT_AMARTYA: [IconId, string, string][] = [
  ["siren", "24×7 Emergency", "ICU & ambulance"],
  ["heart", "Cath Lab", "Modern & ready"],
  ["scan-search", "Endoscopy", "ERCP suite"],
  ["shield", "BMT Unit", "Bone marrow transplant"],
];

/* Gold dust: [left %, size px, duration s, start offset s] – fixed values so SSR and client match */
const DUST: [number, number, number, number][] = [
  [4, 3, 16, 2], [11, 2, 21, 9], [19, 4, 18, 5], [27, 2, 24, 14], [34, 3, 19, 1], [42, 2, 22, 11],
  [50, 3, 17, 7], [57, 2, 25, 3], [63, 4, 20, 13], [70, 2, 18, 6], [76, 3, 23, 10], [83, 2, 19, 4],
  [89, 4, 21, 12], [95, 2, 17, 8],
];

type Slide = { label: string; tab: string; content: ReactNode; side: ReactNode };

export default function Hero() {
  const { setBooking, setFilter, showCentre } = useBooking();

  const slides: Slide[] = [
    {
      label: "Amartya",
      tab: "Amartya",
      content: (
        <>
          <p className="hs-eyebrow ri" style={d(0)}><span className="badge-soon">Opening soon</span> {SITE.locality}</p>
          <h1 className="hs-title">
            <span className="ln"><span className="ri" style={d(1)}>Multi super speciality care,</span></span>
            <span className="ln"><span className="ri" style={d(2)}><em>close to home.</em></span></span>
          </h1>
          <p className="hs-text ri" style={d(3)}>
            A {SITE.beds}-bed hospital founded by doctors Bihar already knows and trusts, with advanced technology and 24×7 emergency care.
          </p>
          <div className="hs-actions ri" style={d(4)}>
            <Link href="#appointment" className="btn btn-gold" onClick={() => setBooking()}>Book Appointment</Link>
            <Link href="#doctors" className="btn btn-outline-light">Find a Doctor</Link>
          </div>
        </>
      ),
      side: (
        <div className="hs-art hs-art-box" aria-hidden="true">
          <div className="rings"><i /><i /><i /></div>
          <div className="at-medal">
            <span className="at-medal-k">At Amartya</span>
            <strong>{SITE.beds}</strong>
            <span className="at-medal-v">Beds</span>
          </div>
          {AT_AMARTYA.map(([icon, title, sub], i) => (
            <div className={`at-chip at-chip-${i + 1}`} key={title}>
              <span className="at-chip-ic"><Icon id={icon} /></span>
              <span>
                <b>{title}</b>
                <small>{sub}</small>
              </span>
            </div>
          ))}
        </div>
      ),
    },
    {
      label: "Cardiology",
      tab: "Cardiology",
      content: (
        <>
          <p className="hs-eyebrow ri" style={d(0)}>Cardiology</p>
          <h2 className="hs-title">
            <span className="ln"><span className="ri" style={d(1)}>Advanced heart care,</span></span>
            <span className="ln"><span className="ri" style={d(2)}><em>round the clock.</em></span></span>
          </h2>
          <p className="hs-text ri" style={d(3)}>
            A modern cath lab with an experienced team for angiography, angioplasty, BMV and device implants.
          </p>
          <ul className="hs-points ri" style={d(4)}>
            <li>Primary angioplasty for heart attack</li><li>Atherectomy</li><li>Pacemaker, ICD &amp; CRT</li><li>Heart failure care</li>
          </ul>
          <div className="hs-actions ri" style={d(5)}>
            <Link href="#appointment" className="btn btn-gold" onClick={() => setBooking("Cardiology")}>Book Appointment</Link>
            <Link href="#doctors" className="btn btn-outline-light" onClick={() => setFilter("Cardiology")}>Find a Doctor</Link>
          </div>
        </>
      ),
      side: <Art id="heart" />,
    },
    {
      label: "Gastro and Hemato-Oncology",
      tab: "Gastro · BMT",
      content: (
        <>
          <p className="hs-eyebrow ri" style={d(0)}>Gastro · Hemato-Oncology</p>
          <h2 className="hs-title">
            <span className="ln"><span className="ri" style={d(1)}>Liver care and bone marrow</span></span>
            <span className="ln"><span className="ri" style={d(2)}>transplant <em>in Patna.</em></span></span>
          </h2>
          <p className="hs-text ri" style={d(3)}>
            Endoscopy and ERCP, FibroScan, and autologous and allogeneic bone marrow transplant, close to home.
          </p>
          <ul className="hs-points ri" style={d(4)}>
            <li>Therapeutic endoscopy</li><li>ERCP</li><li>FibroScan</li><li>HEPA-filtered BMT rooms</li><li>Day-care chemotherapy</li>
          </ul>
          <div className="hs-actions ri" style={d(5)}>
            <Link href="#appointment" className="btn btn-gold" onClick={() => setBooking()}>Book Appointment</Link>
            <Link href="#centres" className="btn btn-outline-light" onClick={() => showCentre(0)}>Know More</Link>
          </div>
        </>
      ),
      side: <Art id="droplet" />,
    },
  ];

  const s = useSlider<HTMLElement>(slides.length, "intro");

  /* Mouse parallax + cursor glow: CSS variables only, no re-render */
  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const el = e.currentTarget;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--px", (x - 0.5).toFixed(3));
    el.style.setProperty("--py", (y - 0.5).toFixed(3));
    el.style.setProperty("--sx", `${(x * 100).toFixed(1)}%`);
    el.style.setProperty("--sy", `${(y * 100).toFixed(1)}%`);
  };
  const onLeave = (e: PointerEvent<HTMLElement>) => {
    e.currentTarget.style.setProperty("--px", "0");
    e.currentTarget.style.setProperty("--py", "0");
  };

  return (
    <section
      className={`hero-slider ${s.pauseClass}`}
      aria-roledescription="carousel"
      aria-label="Amartya highlights"
      ref={s.rootRef}
      style={{ "--dur": `${SITE.heroSlideMs}ms` } as CSSProperties}
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") s.next();
        if (e.key === "ArrowLeft") s.prev();
      }}
      {...s.handlers}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
    >
      <div className="hs-spot" aria-hidden="true" />
      <div className="hs-dust" aria-hidden="true">
        {DUST.map(([l, size, dur, delay], i) => (
          <i key={i} style={{ left: `${l}%`, width: size, height: size, animationDuration: `${dur}s`, animationDelay: `-${delay}s` }} />
        ))}
      </div>
      <div className="hs-bg" aria-hidden="true">
        <div className="hs-glow" />
        <svg className="hs-arcs" viewBox="0 0 1000 1000">
          <g fill="none">
            <circle cx="500" cy="500" r="480" className="a-m" />
            <circle cx="500" cy="500" r="430" className="a-g" strokeDasharray="2 14" />
            <circle cx="500" cy="500" r="380" className="a-m" />
            <circle cx="500" cy="500" r="330" className="a-g" />
            <circle cx="500" cy="500" r="280" className="a-m" />
            <circle cx="500" cy="500" r="230" className="a-g" strokeDasharray="1 10" />
          </g>
        </svg>
      </div>

      <div className="hs-track">
        {slides.map((slide, k) => (
          <article
            key={slide.label}
            className={`hs-slide${k === s.index ? " is-active" : ""}`}
            role="group"
            aria-roledescription="slide"
            aria-label={`${k + 1} of ${slides.length}`}
            aria-hidden={k !== s.index}
            inert={k !== s.index}
          >
            <div className="container hs-grid">
              <div className="hs-copy">{slide.content}</div>
              {slide.side}
            </div>
          </article>
        ))}
      </div>

      <div className="container hs-controls">
        <div className="hs-counter" aria-hidden="true">
          <span className="hs-current">{String(Math.max(s.index, 0) + 1).padStart(2, "0")}</span>
          <i />
          <span>{String(slides.length).padStart(2, "0")}</span>
        </div>
        <div className="hs-tabs" role="tablist" aria-label="Choose slide">
          {slides.map((slide, k) => (
            <button
              key={slide.label}
              className={`hs-tab${k === s.index ? " is-active" : ""}${k < s.index ? " is-done" : ""}`}
              role="tab"
              aria-selected={k === s.index}
              aria-label={slide.label}
              onClick={() => s.go(k)}
            >
              <span className="tab-label">{slide.tab}</span>
              <span className="bar"><span key={s.barKey(k)} className="bar-fill" onAnimationEnd={s.onBarEnd(k)} /></span>
            </button>
          ))}
        </div>
        <div className="hs-arrows">
          <button className="hs-prev" aria-label="Previous slide" onClick={s.prev}><Icon id="left" /></button>
          <button className="hs-next" aria-label="Next slide" onClick={s.next}><Icon id="right" /></button>
        </div>
      </div>
    </section>
  );
}
