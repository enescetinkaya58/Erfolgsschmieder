import Link from "next/link";
import JsonLd from "./JsonLd";
import { SITE } from "@/lib/site";

// Sichtbare Brotkrumen plus BreadcrumbList-Strukturdaten.
export default function Breadcrumbs({ pfad, hell = false }: { pfad: { name: string; href: string }[]; hell?: boolean }) {
  const alle = [{ name: "Start", href: "/" }, ...pfad];
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: alle.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.name, item: `${SITE.url}${p.href === "/" ? "" : p.href}` })),
        }}
      />
      <nav aria-label="Brotkrumen" className={`text-sm ${hell ? "text-soft" : "text-muted"}`}>
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-1">
          {alle.map((p, i) => (
            <li key={p.href} className="flex items-center gap-2">
              {i > 0 && <span aria-hidden="true">/</span>}
              {i < alle.length - 1 ? (
                <Link href={p.href} className="underline underline-offset-4 hover:text-brand">{p.name}</Link>
              ) : (
                <span aria-current="page" className={hell ? "text-white" : "text-ink"}>{p.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
}
