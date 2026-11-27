import type { MetadataRoute } from "next";
import { site } from "@/config/site";
import { getProjects } from "@/data/projects";
import { locales } from "@/i18n/locale";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", ...getProjects().map(({ slug }) => "/work/" + slug)].flatMap((path) => {
    const languages = { en: new URL("/en" + path, site.url).href, es: new URL("/es" + path, site.url).href };
    return locales.map((locale) => ({ url: languages[locale], alternates: { languages } }));
  });
}
