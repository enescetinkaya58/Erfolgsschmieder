import { isOpen } from "@/lib/site";

// Zeigt Rechtsdaten aus site.ts; offene Platzhalter sind deutlich markiert.
export default function Rechtswert({ v }: { v: string }) {
  return isOpen(v) ? <mark className="bg-accent-light text-brand-dark px-1.5 rounded font-semibold">{v}</mark> : <>{v}</>;
}
