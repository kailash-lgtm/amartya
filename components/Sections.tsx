/* Static (server-rendered) home sections */
import Image from "next/image";
import Link from "next/link";
import { FACILITIES, LEADERS, SITE } from "@/lib/data";
import { Icon, IconRing } from "./Icon";
import BookLink from "./BookLink";
import Social from "./Social";

export function Leadership() {
  return (
    <section className="section leadership" id="leadership">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Leadership</p>
          <h2 className="h-display">
            The people behind <br />
            <strong>the promise.</strong>
          </h2>
        </div>
        <div className="leaders">
          {LEADERS.map((l) => (
            <article className={`leader${l.main ? " leader-main" : ""}`} key={l.name}>
              <Image src={`/assets/doctors/${l.photo}.jpg`} alt={l.name} width={132} height={132} />
              <div>
                <span className="leader-role">{l.role}</span>
                <h3>{l.name}</h3>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Facilities() {
  return (
    <section className="section facilities" id="facilities">
      <div className="container">
        <div className="section-head split">
          <div>
            <p className="eyebrow eyebrow-light">Technology &amp; Facilities</p>
            <h2 className="h-display light">
              A {SITE.beds}-bed hospital <br />
              <strong>built around its specialities.</strong>
            </h2>
          </div>
          <p className="section-sub light-text">Everything a patient needs – from first test to final recovery – in one building.</p>
        </div>
        <div className="fac-grid">
          {FACILITIES.map((f) => (
            <div className="fac" key={f.name}>
              <IconRing id={f.icon} />
              <h3>{f.name}</h3>
              <p>{f.line}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Services() {
  return (
    <section className="section services" id="services" aria-labelledby="services-title">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">Patient Services</p>
          <h2 className="h-display" id="services-title">
            Help, whenever <br />
            <strong>you need it.</strong>
          </h2>
        </div>
        <div className="service-grid">
          <article className="service service-em">
            <IconRing id="siren" />
            <h3>24×7 Emergency &amp; Ambulance</h3>
            <p>Round-the-clock emergency team, ambulance bay and resuscitation, backed by ICU and CCU.</p>
            <a href={`tel:${SITE.phone}`}>Call {SITE.phoneLabel} <Icon id="arrow" /></a>
          </article>
          <article className="service">
            <IconRing id="search-check" />
            <h3>Second Opinion</h3>
            <p>Already diagnosed elsewhere? Share your reports and get a considered view from our specialists before deciding on treatment.</p>
            <Link href="#appointment">Request a call back <Icon id="arrow" /></Link>
          </article>
          <article className="service">
            <IconRing id="clipboard" />
            <h3>Preventive Health Check-ups</h3>
            <p>Early screening for heart, liver and kidney disease, with diet and lifestyle guidance. Packages coming soon.</p>
            <BookLink speciality="Internal Medicine">Enquire now <Icon id="arrow" /></BookLink>
          </article>
          <article className="service">
            <IconRing id="flask" />
            <h3>Diagnostics &amp; 24×7 Pharmacy</h3>
            <p>Laboratory, X-ray, ultrasound and CT under one roof, and a pharmacy that never closes.</p>
            <Link href="#appointment">Book a test <Icon id="arrow" /></Link>
          </article>
        </div>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section className="section contact" id="contact">
      <div className="container contact-grid">
        <div className="contact-copy">
          <p className="eyebrow">Contact Us</p>
          <h2 className="h-display">
            We are here, <br />
            <strong>round the clock.</strong>
          </h2>

          <ul className="contact-list">
            <li>
              <span className="ic-wrap"><Icon id="pin" /></span>
              <div>
                <span className="cl-label">Address</span>
                <span>{SITE.addressLines[0]}<br />{SITE.addressLines[1]}</span>
              </div>
            </li>
            <li>
              <span className="ic-wrap"><Icon id="phone" /></span>
              <div>
                <span className="cl-label">Appointments · Emergency · Ambulance</span>
                <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a> · <a href={`tel:${SITE.phone2}`}>{SITE.phone2Label}</a>
              </div>
            </li>
            <li>
              <span className="ic-wrap"><Icon id="clock" /></span>
              <div>
                <span className="cl-label">Hours</span>
                {/* TODO: OPD timings (brief §13) */}
                <span>Emergency, ICU &amp; Pharmacy: 24×7<br />OPD timings will be announced before opening</span>
              </div>
            </li>
          </ul>

          <div className="contact-cta">
            <a className="btn btn-primary" href={SITE.mapsUrl} target="_blank" rel="noopener">
              Open in Google Maps <Icon id="arrow-up" />
            </a>
            <figure className="qr">
              <Image src="/assets/directions-qr.png" alt="QR code for directions to Amartya Hospital on Google Maps" width={96} height={96} unoptimized />
              <figcaption>Scan for directions</figcaption>
            </figure>
          </div>
          <div className="contact-social">
            <span className="social-title">Follow us</span>
            <Social variant="dark" />
          </div>
        </div>

        <div className="map-wrap">
          <iframe
            title="Map showing Amartya Multi Super Speciality Hospital, Kankarbagh, Patna"
            src={SITE.mapEmbed}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>
      </div>
    </section>
  );
}

export function CtaBand() {
  return (
    <section className="cta-band">
      <div className="container cta-inner">
        <h2>Multi super speciality. <strong>One roof. Round the clock.</strong></h2>
        <div className="cta-actions">
          <Link href="/#appointment" className="btn btn-gold">Book Appointment</Link>
          <a href={`tel:${SITE.phone}`} className="btn btn-outline-light">Call 24×7</a>
        </div>
      </div>
    </section>
  );
}
