import { notFound } from "next/navigation";
import { site } from "@/config/site";
import { featuredProjects } from "@/data/projects";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale, locales } from "@/i18n/locale";
import { socialImage, socialSize } from "@/lib/social-image";

export const size = socialSize;
export const contentType = "image/png";
export function generateStaticParams() { return locales.map((locale) => ({ locale })); }

export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return socialImage(site.name, dictionaries[locale].headline, featuredProjects[0].line.color);
}
