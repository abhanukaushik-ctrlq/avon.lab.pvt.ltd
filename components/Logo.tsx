import Link from "next/link";
import { SITE } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${light ? " brand--light" : ""}`}
      aria-label={`${SITE.brand} — home`}
    >
      <svg className="brand__mark" viewBox="0 0 44 44" aria-hidden="true">
        <rect width="44" height="44" rx="13" fill="currentColor" />
        <path
          d="M12.5 22.6l6.2 6.2L31.5 15"
          stroke="var(--mark-check, #d7f06a)"
          strokeWidth="3.4"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand__text">
        <span className="brand__name">{SITE.brand}</span>
        <span className="brand__sub">Analytical Testing Laboratory</span>
      </span>
    </Link>
  );
}
