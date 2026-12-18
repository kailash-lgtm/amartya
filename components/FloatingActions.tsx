"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { SITE, whatsappLink } from "@/lib/data";
import { Icon } from "./Icon";

type Tab = "home" | "doctors" | "book" | "";

export default function FloatingActions() {
  const pathname = usePathname();
  const [showFab, setShowFab] = useState(false);
  const [active, setActive] = useState<Tab>("");

  useEffect(() => {
    const onScroll = () => {
      setShowFab(window.scrollY > 700);
      /* App-style tab highlight: which section is under the middle of the screen */
      if (pathname !== "/") return setActive(pathname.startsWith("/doctors") ? "doctors" : "");
      const mid = window.innerHeight * 0.45;
      const inView = (id: string) => {
        const r = document.getElementById(id)?.getBoundingClientRect();
        return !!r && r.top < mid && r.bottom > mid;
      };
      setActive(inView("doctors") ? "doctors" : inView("appointment") ? "book" : "home");
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  const cls = (t: Tab) => (active === t ? "is-active" : undefined);

  return (
    <>
      {/* Desktop round call button */}
      <a
        className={`fab-call${showFab ? " show" : ""}`}
        href={`tel:${SITE.phone}`}
        aria-label={`Call 24×7 emergency ${SITE.phoneLabel}`}
      >
        <Icon id="phone" />
      </a>

      {/* Mobile app tab bar: Home · Doctors · [Book] · Call · WhatsApp */}
      <nav className="quick-bar" aria-label="Quick actions">
        <Link href="/" className={cls("home")} onClick={(e) => {
          if (pathname === "/") { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }
        }}>
          <Icon id="home" />Home
        </Link>
        <Link href="/#doctors" className={cls("doctors")}><Icon id="user" />Doctors</Link>
        <Link href="/#appointment" className={`qb-book ${cls("book") ?? ""}`.trim()}>
          <span className="qb-book-btn"><Icon id="calendar" /></span>Book
        </Link>
        <a href={`tel:${SITE.phone}`} className="qb-call"><Icon id="phone" />Call 24×7</a>
        <a
          href={whatsappLink("Hello Amartya Hospital, I would like some help.")}
          className="qb-wa"
          target="_blank"
          rel="noopener"
        >
          <Icon id="chat" />WhatsApp
        </a>
      </nav>
    </>
  );
}
