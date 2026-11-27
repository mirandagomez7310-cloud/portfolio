import type { Metadata } from "next";
import { site } from "@/config/site";
import type { Locale } from "@/i18n/locale";

export function pageMetadata(locale: Locale, title: string, description: string, path = ""): Metadata {
  const canonical = "/" + locale + path;
  const images = [canonical + "/opengraph-image"];
  return {
    title, description,
    alternates: { canonical, languages: { en: "/en" + path, es: "/es" + path } },
    openGraph: {
      title, description, url: canonical, siteName: site.name, images,
      type: "website", locale: locale === "es" ? "es_MX" : "en_US",
    },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
