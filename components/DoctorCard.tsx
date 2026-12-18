import Image from "next/image";
import Link from "next/link";
import { SITE, type Doctor } from "@/lib/data";
import BookLink from "./BookLink";
import { Icon } from "./Icon";

/* Same card as the home-page finder, for server-rendered pages */
export default function DoctorCard({ d }: { d: Doctor }) {
  return (
    <article className="doc-card">
      <Image className="doc-photo" src={`/assets/doctors/${d.photo}.jpg`} alt={d.name} width={104} height={104} />
      <div className="doc-info">
        <h3><Link href={`/doctors/${d.slug}`}>{d.name}</Link></h3>
        <span className="doc-spec">{d.spec}</span>
        <p className="doc-qual">{d.qual}</p>
        <span className="doc-role">{d.role}</span>
        <p className="doc-focus">{d.focus}</p>
        <div className="doc-actions">
          <BookLink speciality={d.spec} doctor={d.name} className="doc-book">
            <Icon id="calendar" />Book
          </BookLink>
          <a href={`tel:${SITE.phone}`} className="doc-call"><Icon id="phone" />Call</a>
        </div>
      </div>
    </article>
  );
}
