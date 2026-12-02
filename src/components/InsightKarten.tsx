import Link from "next/link";
import { ArrowRightIcon } from "./icons";
import { INSIGHTS, lesezeitMin, type Insight } from "@/lib/insights";

export function InsightKarte({ i }: { i: Insight }) {
  return (
    <li className="reveal">
      <Link href={`/insights/${i.slug}`} className="group flex h-full flex-col rounded-lg border border-line bg-white p-7 hover:border-accent transition-colors">
        <p className="eyebrow">{i.thema}</p>
        <h3 className="mt-4 text-2xl text-brand leading-snug">{i.titel}</h3>
        <p className="mt-3 flex-1 text-[0.95rem] text-muted">{i.teaser}</p>
        <p className="mt-5 pt-4 border-t border-line text-sm text-muted">{lesezeitMin(i)} Min. Lesezeit · Stand {i.stand}</p>
        <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-brand group-hover:gap-3 transition-all">Lesen <ArrowRightIcon /></span>
      </Link>
    </li>
  );
}

export function InsightListe({ limit, ohne }: { limit?: number; ohne?: string }) {
  return (
    <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">
      {INSIGHTS.filter((x) => x.slug !== ohne).slice(0, limit).map((i) => (<InsightKarte key={i.slug} i={i} />))}
    </ul>
  );
}
