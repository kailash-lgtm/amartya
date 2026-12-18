"use client";

import Image from "next/image";
import Link from "next/link";
import { DOCTORS, SITE, SPECIALITIES } from "@/lib/data";
import { useBooking } from "./BookingContext";
import { Icon } from "./Icon";

/* Only specialities that have listed doctors, in the approved order */
const FILTERS = ["All", ...SPECIALITIES.map((s) => s.name).filter((n) => DOCTORS.some((d) => d.spec === n))];

export default function DoctorFinder() {
  const { filter, setFilter, query, setQuery, setBooking } = useBooking();
  const q = query.trim().toLowerCase();
  const list = DOCTORS.filter((d) => (filter === "All" || d.spec === filter) && (!q || d.name.toLowerCase().includes(q)));

  return (
    <section className="section doctors-sec" id="doctors">
      <div className="container">
        <div className="section-head split">
          <div>
            <p className="eyebrow">Find a Doctor</p>
            <h2 className="h-display">
              Doctors you <br />
              <strong>already know and trust.</strong>
            </h2>
          </div>
          <div className="finder-search">
            <Icon id="search" />
            <input
              type="search"
              placeholder="Search by doctor name"
              aria-label="Search by doctor name"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>
        </div>

        <div className="finder-filters" role="group" aria-label="Filter by speciality">
          {FILTERS.map((f) => (
            <button key={f} type="button" aria-pressed={filter === f} onClick={() => setFilter(f)}>
              {f === "All" ? "All doctors" : f}
            </button>
          ))}
        </div>

        <div className="doc-grid" aria-live="polite">
          {list.map((d) => (
            <article className="doc-card" key={d.slug}>
              <Image className="doc-photo" src={`/assets/doctors/${d.photo}.jpg`} alt={d.name} width={104} height={104} />
              <div className="doc-info">
                <h3><Link href={`/doctors/${d.slug}`}>{d.name}</Link></h3>
                <span className="doc-spec">{d.spec}</span>
                <p className="doc-qual">{d.qual}</p>
                <span className="doc-role">{d.role}</span>
                <p className="doc-focus">{d.focus}</p>
                <div className="doc-actions">
                  <a href="#appointment" className="doc-book" onClick={() => setBooking(d.spec, d.name)}>
                    <Icon id="calendar" />Book
                  </a>
                  <a href={`tel:${SITE.phone}`} className="doc-call"><Icon id="phone" />Call</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        {list.length === 0 && (
          <p className="doc-empty">
            No doctor matches your search. Please call <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a> for help.
          </p>
        )}
      </div>
    </section>
  );
}
