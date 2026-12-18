"use client";

import { SITE, SPECIALITIES } from "@/lib/data";
import { useBooking } from "./BookingContext";
import { Icon, IconRing } from "./Icon";

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

export default function QuickActions() {
  const { setBooking, setFilter, query, setQuery } = useBooking();

  return (
    <section className="quick-actions" aria-label="Quick actions">
      <div className="container qa-grid">
        <label className="qa">
          <IconRing id="stetho" />
          <span className="qa-body">
            <span className="qa-label">Choose a department</span>
            <select
              aria-label="Choose a department"
              defaultValue=""
              onChange={(e) => {
                if (!e.target.value) return;
                setBooking(e.target.value);
                setFilter(e.target.value);
                scrollTo("appointment");
              }}
            >
              <option value="">Select speciality</option>
              {SPECIALITIES.map((s) => <option key={s.slug}>{s.name}</option>)}
            </select>
          </span>
        </label>

        <form
          className="qa"
          role="search"
          onSubmit={(e) => {
            e.preventDefault();
            scrollTo("doctors");
          }}
        >
          <IconRing id="search" />
          <span className="qa-body">
            <span className="qa-label">Find a Doctor</span>
            <input
              type="search"
              placeholder="Search by name"
              aria-label="Search doctor by name"
              value={query}
              onChange={(e) => {
                setFilter("All");
                setQuery(e.target.value);
              }}
            />
          </span>
        </form>

        <a className="qa" href="#appointment" onClick={() => setBooking()}>
          <IconRing id="callback" />
          <span className="qa-body">
            <span className="qa-label">Request a Call Back</span>
            <span className="qa-sub">We’ll call you to confirm</span>
          </span>
        </a>

        <a className="qa qa-em" href={`tel:${SITE.phone}`}>
          <span className="ic-wrap"><Icon id="siren" /></span>
          <span className="qa-body">
            <span className="qa-label">24×7 Emergency</span>
            <span className="qa-sub">{SITE.phoneLabel}</span>
          </span>
        </a>
      </div>
    </section>
  );
}
