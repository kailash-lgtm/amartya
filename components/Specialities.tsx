import Link from "next/link";
import { SPECIALITIES } from "@/lib/data";
import { IconRing } from "./Icon";

export default function Specialities() {
  return (
    <section className="section specialities" id="specialities">
      <div className="container">
        <div className="section-head split">
          <div>
            <p className="eyebrow">Specialities</p>
            <h2 className="h-display">
              Multi super speciality care, <br />
              <strong>under one roof.</strong>
            </h2>
          </div>
          <p className="section-sub">Every department backed by 24×7 emergency, intensive care and one coordinated team.</p>
        </div>

        <div className="spec-grid">
          {SPECIALITIES.map((s, i) => (
            <Link className="spec" href={`/specialities/${s.slug}`} key={s.slug}>
              <span className="spec-num">{String(i + 1).padStart(2, "0")}</span>
              <IconRing id={s.icon} />
              <div>
                <h3>{s.name}</h3>
                <p>{s.tile}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
