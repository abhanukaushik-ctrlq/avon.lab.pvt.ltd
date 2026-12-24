import type { ReactNode } from "react";
import Breadcrumbs from "./Breadcrumbs";

type Crumb = { name: string; href?: string };

type Props = {
  eyebrow?: string;
  title: ReactNode;
  lead?: ReactNode;
  crumbs?: Crumb[];
  children?: ReactNode;
  align?: "left" | "center";
};

export default function PageHero({
  eyebrow,
  title,
  lead,
  crumbs,
  children,
  align = "left",
}: Props) {
  return (
    <section className={`page-hero${align === "center" ? " page-hero--center" : ""}`}>
      <div className="container">
        {crumbs && <Breadcrumbs items={crumbs} />}
        {eyebrow && <p className="eyebrow">{eyebrow}</p>}
        <h1 className="page-hero__title display">{title}</h1>
        {lead && <p className="page-hero__lead">{lead}</p>}
        {children}
      </div>
    </section>
  );
}
