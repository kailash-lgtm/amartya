import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { DOCTORS, SITE, SPECIALITIES, VALUES } from "@/lib/data";
import { Icon } from "./Icon";

export default function About() {
  return (
    <section className="section about" id="about">
      <div className="container about-grid">
        <div className="about-head">
          <p className="eyebrow">About Amartya</p>
          <h2 className="h-display">
            A multi super speciality <br />
            <strong>hospital for Bihar.</strong>
          </h2>
          <div className="about-word" aria-hidden="true">
            <span>A·mar·tya</span>
            <small>Sanskrit — “immortal”</small>
          </div>

          <div className="founders">
            <span className="founders-label">Founded by doctors</span>
            <div className="faces-row">
              {DOCTORS.map((d, i) => (
                <Image
                  key={d.slug}
                  src={`/assets/doctors/${d.photo}.jpg`}
                  alt={d.name}
                  title={d.name}
                  width={52}
                  height={52}
                  style={{ "--i": i } as CSSProperties}
                />
              ))}
            </div>
            <p>
              Specialists Bihar already knows and trusts – now together, <strong>under one roof.</strong>
            </p>
            <Link href="#doctors" className="founders-link">
              Meet our doctors <Icon id="arrow" />
            </Link>
            <div className="founders-promise" aria-label={SITE.promise}>
              <span>Hope</span><i /><span>Trust</span><i /><span>Excellence</span>
            </div>
          </div>
        </div>
        <div className="about-copy">
          <p className="about-lead">
            Amartya Multi Super Speciality Hospital is a new {SITE.beds}-bed hospital on Kankarbagh Main Road, Patna,
            founded by doctors you already know and trust – experienced experts in their fields who have cared for
            families across Bihar for years.
          </p>
          <p>
            We bring advanced care in gastroenterology and hepatology, cardiology, hematology and bone marrow
            transplant, neurology, anesthesia and critical care, general and laparoscopic surgery, gastro surgery,
            orthopaedics and joint replacement, nephrology and internal medicine under one roof.
          </p>
          <p>
            Every department is backed by 24×7 emergency, intensive care and one coordinated team, so patients get
            advanced treatment close to home, with honest advice and ethical practice.
          </p>

          <div className="vm-grid">
            <div className="vm vm-dark">
              <span className="vm-label">Vision</span>
              <p>
                To be a centre of excellence in multi super speciality healthcare, recognised for clinical excellence,
                ethical practice and compassionate care that is accessible and affordable to all.
              </p>
            </div>
            <div className="vm">
              <span className="vm-label">Mission</span>
              <p>
                To deliver comprehensive, patient-centred healthcare through skilled specialists, advanced technology
                and evidence-based practice, ensuring quality care that is safe, transparent and affordable, round the
                clock.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="values">
          {VALUES.map((v, i) => (
            <div className="value" key={v.name}>
              <span className="value-num">{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.name}</h3>
              <p>{v.line}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Large drifting ribbon of specialities */}
      <div className="ribbon" aria-hidden="true">
        <div className="ribbon-track">
          {[0, 1].map((copy) => (
            <div className="ribbon-set" key={copy}>
              {SPECIALITIES.map((sp, i) => (
                <span key={sp.slug} className={i % 2 ? "outline" : undefined}>{sp.name}</span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
