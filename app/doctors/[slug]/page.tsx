import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DOCTORS, SITE, specialityByName } from "@/lib/data";
import { Icon } from "@/components/Icon";
import BookLink from "@/components/BookLink";
import DoctorCard from "@/components/DoctorCard";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return DOCTORS.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const d = DOCTORS.find((x) => x.slug === slug);
  if (!d) return {};
  return { title: `${d.name} – ${d.spec}`, description: `${d.name}, ${d.qual}. ${d.role}, Amartya Hospital, Patna. ${d.focus}.` };
}

export default async function DoctorPage({ params }: Props) {
  const { slug } = await params;
  const d = DOCTORS.find((x) => x.slug === slug);
  if (!d) notFound();
  const spec = specialityByName(d.spec);
  const colleagues = DOCTORS.filter((x) => x.spec === d.spec && x.slug !== d.slug);

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link><span aria-hidden="true">/</span>
            <Link href="/#doctors">Find a Doctor</Link><span aria-hidden="true">/</span>
            <span aria-current="page">{d.name}</span>
          </nav>
          <div className="profile">
            <Image className="profile-photo" src={`/assets/doctors/${d.photo}.jpg`} alt={d.name} width={220} height={220} priority />
            <div>
              <p className="eyebrow eyebrow-light">{d.role}</p>
              <h1 className="h-display light">{d.name}</h1>
              {spec ? (
                <Link href={`/specialities/${spec.slug}`} className="profile-spec">{d.spec}</Link>
              ) : (
                <span className="profile-spec">{d.spec}</span>
              )}
              <p className="page-lead">{d.qual}</p>
              <div className="page-actions">
                <BookLink speciality={d.spec} doctor={d.name} className="btn btn-gold">Book Appointment</BookLink>
                <a href={`tel:${SITE.phone}`} className="btn btn-outline-light">Call {SITE.phoneLabel}</a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container page-grid">
          <div className="page-card">
            <h2 className="page-h2">Areas of focus</h2>
            <ul className="page-list">
              {d.focus.split(/,\s*|\s·\s/).map((x) => (
                <li key={x}><Icon id="check" />{x.charAt(0).toUpperCase() + x.slice(1)}</li>
              ))}
            </ul>
          </div>
          <aside className="page-card page-side">
            <h2 className="page-h2">Consultation</h2>
            {/* TODO: OPD days & timings per doctor (brief §13) */}
            <p>OPD days and timings will be shared before opening. Our team will confirm your slot when you book.</p>
            <BookLink speciality={d.spec} doctor={d.name} className="btn btn-primary btn-block">Request a call back</BookLink>
            <p className="page-side-em">
              <Icon id="siren" /> Emergency 24×7: <a href={`tel:${SITE.phone}`}>{SITE.phoneLabel}</a>
            </p>
          </aside>
        </div>
      </section>

      {colleagues.length > 0 && (
        <section className="section page-doctors">
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Also in {d.spec}</p>
              <h2 className="h-display">Our team</h2>
            </div>
            <div className="doc-grid">
              {colleagues.map((c) => <DoctorCard d={c} key={c.slug} />)}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
