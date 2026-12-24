import Link from "next/link";
import JsonLd from "./JsonLd";
import { breadcrumbSchema } from "@/lib/seo";

type Crumb = { name: string; href?: string };

export default function Breadcrumbs({ items }: { items: Crumb[] }) {
  const schemaItems = [
    { name: "Home", path: "/" },
    ...items.map((item) => ({ name: item.name, path: item.href || "#" })),
  ].filter((i) => i.path !== "#");

  return (
    <>
      <nav className="breadcrumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link>
        {items.map((item, i) => (
          <span key={item.name} className="breadcrumbs__item">
            <span className="breadcrumbs__sep" aria-hidden="true">
              /
            </span>
            {item.href && i < items.length - 1 ? (
              <Link href={item.href}>{item.name}</Link>
            ) : (
              <span aria-current="page">{item.name}</span>
            )}
          </span>
        ))}
      </nav>
      <JsonLd data={breadcrumbSchema(schemaItems)} />
    </>
  );
}
