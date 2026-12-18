import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE, SPECIALITIES, doctorsFor } from "@/lib/data";
import { Icon, IconRing } from "@/components/Icon";
import BookLink from "@/components/BookLink";
import DoctorCard from "@/components/DoctorCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return SPECIALITIES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const s = SPECIALITIES.find((x) => x.slug === slug);
  if (!s) return {};
  return { title: `${s.name} in Patna`, description: `${s.tagline}. ${s.summary}` };
}

export default async function SpecialityPage({ params }: Props) {
  const { slug } = await params;
  const s = SPECIALITIES.find((x) => x.slug === slug);
  if (!s) notFound();
  const doctors = doctorsFor(s.name);
  const others = SPECIALITIES.filter((x) => x.slug !== s.slug);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/#specialities">Specialities</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{s.name}</span>
          </nav>
          <div className="page-hero-row">
            <IconRing id={s.icon} />
            <div>
              <p className="eyebrow eyebrow-light">{s.tagline}</p>
              <h1 className="h-display light">{s.name}</h1>
            </div>
          </div>
          <p className="page-lead">{s.summary}</p>
          <div className="page-actions">
            <BookLink speciality={s.name} className="btn btn-gold">Book Appointment</BookLink>
            <a href={`tel:${SITE.phone}`} className="btn btn-outline-light">Call {SITE.phoneLabel}</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container page-grid">
          <div className="page-card">
            <h2 className="page-h2">What we treat &amp; offer</h2>
            <ul className="page-list">
              {s.services.map((x) => (
                <li key={x}><Icon id="check" />{x}</li>
              ))}
            </ul>
          </div>
          <aside className="page-card page-side">
            <h2 className="page-h2">Need help choosing?</h2>
            <p>Our patient care team will guide you to the right specialist and confirm a convenient time.</p>
            <BookLink speciality={s.name} className="btn btn-primary btn-block">Request a call back</BookLink>
            <p className="page-side-em">
              <Icon id="siren" /> Emergency 24×7: <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
            </p>
          </aside>
        </div>
      </section>

      <section className="section page-doctors">
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Our doctors</p>
            <h2 className="h-display">{s.name}</h2>
          </div>
          {doctors.length ? (
            <div className="doc-grid">
              {doctors.map((d) => <DoctorCard d={d} key={d.slug} />)}
            </div>
          ) : (
            <p className="doc-empty">
              Doctor details for this speciality will be announced soon. To book, please call{" "}
              <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a> or{" "}
              <BookLink speciality={s.name}>request a call back</BookLink>.
            </p>
          )}
        </div>
      </section>

      <section className="section page-more">
        <div className="container">
          <h2 className="page-h2">Other specialities</h2>
          <div className="page-chips">
            {others.map((o) => (
              <Link key={o.slug} href={`/specialities/${o.slug}`}>
                <Icon id={o.icon} />{o.name}
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
