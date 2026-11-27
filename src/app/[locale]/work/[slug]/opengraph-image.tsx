import { notFound } from "next/navigation";
import { getProject, getProjects } from "@/data/projects";
import { isLocale, locales } from "@/i18n/locale";
import { socialImage, socialSize } from "@/lib/social-image";

export const size = socialSize;
export const contentType = "image/png";
export function generateStaticParams({ params }: { params: { locale?: string } } = { params: {} }) {
  const languages = params.locale ? [params.locale] : locales;
  return languages.flatMap((locale) => getProjects().map(({ slug }) => ({ locale, slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  return socialImage(project.title, project.tagline[locale], project.line.color);
}
