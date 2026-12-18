import { SOCIAL } from "@/lib/data";
import { Icon } from "./Icon";

/* Outline social icons; variant "light" for dark backgrounds */
export default function Social({ variant = "light", className = "" }: { variant?: "light" | "dark"; className?: string }) {
  return (
    <ul className={`social social-${variant} ${className}`.trim()} aria-label="Amartya Hospital on social media">
      {SOCIAL.map((s) => (
        <li key={s.id}>
          <a
            href={s.href || "#"}
            aria-label={s.name}
            title={s.name}
            {...(s.href ? { target: "_blank", rel: "noopener" } : {})}
          >
            <Icon id={s.id} />
          </a>
        </li>
      ))}
    </ul>
  );
}
