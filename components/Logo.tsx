import Link from "next/link";
import { BASE_PATH, SITE } from "@/lib/site";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link
      href="/"
      className={`brand${light ? " brand--light" : ""}`}
      aria-label={`${SITE.brand} — home`}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`${BASE_PATH}/logo.png`}
        alt=""
        className="brand__mark"
        width={44}
        height={44}
        aria-hidden="true"
        decoding="async"
      />
      <span className="brand__text">
        <span className="brand__name">{SITE.brand}</span>
        <span className="brand__sub">Analytical Testing Laboratory</span>
      </span>
    </Link>
  );
}
