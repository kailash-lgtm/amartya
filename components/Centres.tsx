"use client";

import Image from "next/image";
import { useEffect, useRef, type CSSProperties } from "react";
import { ART, CENTRES, SITE, doctorsFor } from "@/lib/data";
import { useSlider } from "@/lib/useSlider";
import { useBooking } from "./BookingContext";
import { Icon } from "./Icon";

export default function Centres() {
  const { setFilter, centreRequest } = useBooking();
  const s = useSlider<HTMLDivElement>(CENTRES.length, 0);
  const navRef = useRef<HTMLDivElement>(null);
  const { go } = s;

  /* "Know More" links elsewhere can open a specific centre */
  useEffect(() => {
    if (centreRequest.n > 0) go(centreRequest.index);
  }, [centreRequest, go]);

  /* Mobile: keep the active tab in view in the sideways-scrolling tab row */
  useEffect(() => {
    const nav = navRef.current;
    if (!nav || s.index < 0 || nav.scrollWidth <= nav.clientWidth) return;
    const tab = nav.children[s.index] as HTMLElement | undefined;
    if (tab) nav.scrollTo({ left: tab.offsetLeft - nav.offsetLeft - 16, behavior: "smooth" });
  }, [s.index]);

  return (
    <section className="section centres" id="centres">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow eyebrow-light">Centres of Excellence</p>
          <h2 className="h-display light">
            Advanced care, <br />
            <strong>close to home.</strong>
          </h2>
        </div>

        <div
          className={`coe-showcase ${s.pauseClass}`}
          aria-roledescription="carousel"
          aria-label="Centres of Excellence"
          ref={s.rootRef}
          style={{ "--dur": `${SITE.centreSlideMs}ms` } as CSSProperties}
          {...s.handlers}
        >
          <div className="coe-nav" role="tablist" aria-label="Choose a centre" ref={navRef}>
            {CENTRES.map((c, k) => (
              <button
                key={c.name}
                className={`coe-tab${k === s.index ? " is-active" : ""}${k < s.index ? " is-done" : ""}`}
                role="tab"
                aria-selected={k === s.index}
                onClick={() => s.go(k)}
              >
                <span className="ct-num">{String(k + 1).padStart(2, "0")}</span>
                <span className="ct-name">{c.name}</span>
                <span className="bar"><span key={s.barKey(k)} className="bar-fill" onAnimationEnd={s.onBarEnd(k)} /></span>
              </button>
            ))}
          </div>

          <div className="coe-stage">
            {CENTRES.map((c, k) => {
              const art = ART[c.art];
              const docs = doctorsFor(c.spec);
              return (
                <article
                  key={c.name}
                  className={`coe-panel${k === s.index ? " is-active" : ""}`}
                  role="tabpanel"
                  aria-hidden={k !== s.index}
                  inert={k !== s.index}
                >
                  <div className="cp-art" aria-hidden="true">
                    <svg viewBox="0 0 24 24">
                      {art.paths.map((p) => <path key={p} pathLength={1} d={p} />)}
                      <path pathLength={1} className="accent" d={art.accent} />
                    </svg>
                  </div>
                  <div className="cp-body">
                    <p className="cp-tag">{c.tag}</p>
                    <h3>{c.name}</h3>
                    <ul className="cp-points">
                      {c.points.map((p) => <li key={p}>{p}</li>)}
                    </ul>
                    <div className="cp-docs">
                      <span className="faces">
                        {docs.map((d) => (
                          <Image key={d.slug} src={`/assets/doctors/${d.photo}.jpg`} alt={d.name} width={52} height={52} />
                        ))}
                      </span>
                      <a href="#doctors" className="view-docs" onClick={() => setFilter(c.spec)}>
                        View doctors <Icon id="arrow" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
