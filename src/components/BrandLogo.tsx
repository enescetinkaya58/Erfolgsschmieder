import Image from "next/image";
import { SITE } from "@/lib/site";

// "light" = helle Schrift für dunkle Flächen (Namenskonvention der Dateien)
export default function BrandLogo({
  variant = "dark",
  kind = "wordmark",
  height = 40,
  priority = false,
}: {
  variant?: "dark" | "light";
  kind?: "wordmark" | "mark";
  height?: number;
  priority?: boolean;
}) {
  const light = variant === "light";
  const src = kind === "mark" ? (light ? "/360-logo-mark-light.svg" : "/360-logo-mark.svg") : light ? "/360-logo-light.svg" : "/360-logo.svg";
  const width = kind === "mark" ? height : Math.round(height * (1322 / 256));
  return <Image src={src} alt={SITE.name} width={width} height={height} priority={priority} className="block h-auto" style={{ width, height }} />;
}
