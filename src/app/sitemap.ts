import type { MetadataRoute } from "next";
import { LEISTUNGEN, SITE } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const pfade = ["", "/leistungen", ...LEISTUNGEN.map((l) => `/leistungen/${l.slug}`), "/vorgehen", "/referenzen", "/ueber-uns", "/faq", "/kontakt", "/funnel", "/impressum", "/datenschutz"];
  return pfade.map((p) => ({
    url: `${SITE.url}${p}`,
    changeFrequency: "monthly",
    priority: p === "" ? 1 : p.startsWith("/leistungen") ? 0.8 : 0.5,
  }));
}
