import Image from "next/image";
import Orbit from "./Orbit";
import { FOTOS_FREIGEGEBEN } from "@/lib/site";

type P = { bild: string; alt: string; initialen: string; name: string };

// Ohne Einwilligung (FOTOS_FREIGEGEBEN = false) erscheinen Initialen statt Foto.
export default function Portrait({ p, sizes, className = "" }: { p: P; sizes: string; className?: string }) {
  if (FOTOS_FREIGEGEBEN) {
    return <Image src={p.bild} alt={p.alt} fill sizes={sizes} className={`object-cover object-top ${className}`} />;
  }
  return (
    <div role="img" aria-label={p.name} className={`absolute inset-0 overflow-hidden bg-gradient-to-br from-brand to-brand-dark flex items-center justify-center ${className}`}>
      <Orbit className="absolute inset-0 h-full w-full opacity-80" />
      <span className="relative serif text-7xl lg:text-8xl text-accent-light tracking-wide" aria-hidden="true">{p.initialen}</span>
    </div>
  );
}
