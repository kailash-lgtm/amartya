import Image from "next/image";
import Link from "next/link";
import { SITE, SPECIALITIES } from "@/lib/data";
import Social from "./Social";

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <div className="logo-panel">
            <Image src="/assets/amartya-logo.png" alt={SITE.name} width={1200} height={313} />
          </div>
          <p>
            A {SITE.beds}-bed multi super speciality hospital on Kankarbagh Main Road, Patna. A unit of {SITE.legal}.
          </p>
          <span className="social-title">Follow us</span>
          <Social />
        </div>

        <div className="footer-col">
          <h4>Specialities</h4>
          {SPECIALITIES.map((s) => (
            <Link key={s.slug} href={`/specialities/${s.slug}`}>
              {s.name}
            </Link>
          ))}
        </div>

        <div className="footer-col">
          <h4>Patients</h4>
          <Link href="/#doctors">Find a Doctor</Link>
          <Link href="/#appointment">Book Appointment</Link>
          <Link href="/#appointment">Request a Call Back</Link>
          <Link href="/#facilities">Technology &amp; Facilities</Link>
          <Link href="/#patients">Patients &amp; Visitors</Link>
          <Link href="/#about">About Us</Link>
        </div>

        <div className="footer-col">
          <h4>Contact</h4>
          <a href={`tel:${SITE.phone}`} className="footer-phone">{SITE.phoneLabel}</a>
          <a href={`tel:${SITE.phone2}`} className="footer-phone">{SITE.phone2Label}</a>
          <span className="footer-addr">{SITE.address}</span>
          <a href={SITE.mapsUrl} target="_blank" rel="noopener">Get directions →</a>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <span>© {new Date().getFullYear()} {SITE.legal}</span>
          {/* TODO: Privacy Policy, Terms and Disclaimer pages (brief §4, phase 1) – text to be supplied */}
          <span className="footer-legal">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms</a>
            <a href="#">Disclaimer</a>
          </span>
          <span className="footer-promise">Hope <i /> Trust <i /> Excellence</span>
        </div>
      </div>
    </footer>
  );
}
