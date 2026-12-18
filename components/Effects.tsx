"use client";

import { useEffect } from "react";

const INTRO_KEY = "amartya-intro-seen";

/* Cinematic intro (first visit per session):
   emblem + promise on white (logo stays on white per brand rules),
   then the white curtain lifts to reveal the hero.
   Repeat visits get a quick fade. Fires "intro:done" for the hero. */
export function Preloader() {
  useEffect(() => {
    const body = document.body;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(INTRO_KEY) === "1";
      sessionStorage.setItem(INTRO_KEY, "1");
    } catch {}
    const full = !seen && !reduce;
    if (full) body.classList.add("intro-full");

    const hold = full ? 1900 : reduce ? 0 : 350;
    const lift = full ? 900 : 300;
    const t1 = window.setTimeout(() => body.classList.add("is-loaded"), hold);
    const t2 = window.setTimeout(() => {
      body.classList.add("intro-done");
      window.dispatchEvent(new Event("intro:done"));
    }, hold + lift * 0.45);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  return (
    <div className="preloader" aria-hidden="true">
      <div className="pl-inner">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/assets/amartya-emblem.png" alt="" width={512} height={459} />
        <p className="pl-promise">
          <span style={{ animationDelay: ".55s" }}>Hope</span>
          <i style={{ animationDelay: ".75s" }} />
          <span style={{ animationDelay: ".85s" }}>Trust</span>
          <i style={{ animationDelay: "1.05s" }} />
          <span style={{ animationDelay: "1.15s" }}>Excellence</span>
        </p>
        <span className="pl-line"><span /></span>
      </div>
    </div>
  );
}

/* Fade-up reveal for static blocks as they scroll into view */
const REVEAL =
  ".section-head, .about-copy, .about-head, .value, .spec, .fac, .service, .leader, .appt-form, .contact-copy, .map-wrap, .coe-showcase, .qa, .page-card";

export function Reveal() {
  useEffect(() => {
    const els = Array.from(document.querySelectorAll<HTMLElement>(REVEAL));
    els.forEach((el) => el.classList.add("reveal"));
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          const el = en.target as HTMLElement;
          const sibs = Array.from(el.parentElement?.children ?? []).filter((c) => c.classList.contains("reveal"));
          el.style.transitionDelay = `${Math.min(sibs.indexOf(el), 8) * 60}ms`;
          el.classList.add("in");
          io.unobserve(el);
        });
      },
      { threshold: 0.1 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
