"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { SITE, SPECIALITIES } from "@/lib/data";
import { Icon } from "./Icon";
import Social from "./Social";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [dropOpen, setDropOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [navTop, setNavTop] = useState<number | undefined>(undefined);
  const headerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const bar = document.querySelector<HTMLElement>(".scroll-progress span");
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 10);
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar) bar.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      if (headerRef.current) setNavTop(headerRef.current.getBoundingClientRect().bottom);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    document.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  /* Lock page scroll behind the open mobile menu sheet */
  useEffect(() => {
    document.body.classList.toggle("nav-open", open);
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      {/* Emergency strip */}
      <div className="utility-bar">
        <div className="container utility-inner">
          <a className="utility-item utility-emergency" href={`tel:${SITE.phone}`}>
            <span className="pulse-dot" aria-hidden="true" />
            24×7 Emergency &amp; Ambulance: <strong>{SITE.phoneLabel}</strong>
          </a>
          <span className="utility-item hi">{SITE.promise}</span>
          <span className="utility-right">
            <span className="utility-item">
              <Icon id="pin" />
              {SITE.locality}
            </span>
            <a className="utility-item utility-alt" href={`tel:${SITE.phone2}`}>
              <Icon id="phone" />
              {SITE.phone2Label}
            </a>
            <Social className="social-mini" />
          </span>
        </div>
      </div>

      <header className={`site-header${scrolled ? " scrolled" : ""}`} id="top" ref={headerRef}>
        <div className="container header-inner">
          <Link href="/" className="brand" aria-label={`${SITE.name} – home`}>
            <Image
              src="/assets/amartya-logo.png"
              alt={`${SITE.name} – ${SITE.promise}`}
              width={1200}
              height={313}
              priority
            />
          </Link>

          <nav
            className={`main-nav${open ? " open" : ""}`}
            id="main-nav"
            aria-label="Main"
            style={open && navTop !== undefined ? { top: navTop } : undefined}
          >
            <Link href="/#about" onClick={close}><span className="nav-ic"><Icon id="heart" /></span>About Us</Link>
            <div className={`has-drop${dropOpen ? " open" : ""}`}>
              <Link
                href="/#specialities"
                className="drop-toggle"
                aria-haspopup="true"
                aria-expanded={dropOpen}
                onClick={(e) => {
                  if (window.innerWidth <= 960) {
                    e.preventDefault();
                    setDropOpen((v) => !v);
                  }
                }}
              >
                <span className="nav-ic"><Icon id="stetho" /></span>Specialities <Icon id="down" />
              </Link>
              <div className="drop" role="menu">
                {SPECIALITIES.map((s) => (
                  <Link key={s.slug} href={`/specialities/${s.slug}`} role="menuitem" onClick={close}>
                    {s.name}
                  </Link>
                ))}
              </div>
            </div>
            <Link href="/#centres" onClick={close}><span className="nav-ic"><Icon id="pulse" /></span>Centres</Link>
            <Link href="/#doctors" onClick={close}><span className="nav-ic"><Icon id="user" /></span>Find a Doctor</Link>
            <Link href="/#facilities" onClick={close}><span className="nav-ic"><Icon id="monitor" /></span>Facilities</Link>
            <Link href="/#contact" onClick={close}><span className="nav-ic"><Icon id="pin" /></span>Contact Us</Link>
            <Link href="/#appointment" className="btn btn-primary nav-cta" onClick={close}>
              Book Appointment
            </Link>
            {/* Mobile sheet footer */}
            <div className="nav-extra">
              <a className="nav-em" href={`tel:${SITE.phone}`}>
                <span className="pulse-dot" aria-hidden="true" />
                <span>
                  <small>24×7 Emergency &amp; Ambulance</small>
                  <strong>{SITE.phoneLabel}</strong>
                </span>
                <Icon id="phone" />
              </a>
              <Social variant="dark" />
            </div>
          </nav>

          <a className="hdr-call" href={`tel:${SITE.phone}`} aria-label={`Call 24×7 emergency ${SITE.phoneLabel}`}>
            <Icon id="phone" />
          </a>

          <button
            className="nav-toggle"
            aria-controls="main-nav"
            aria-expanded={open}
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
