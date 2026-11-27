import Image from "next/image";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { site } from "@/config/site";
import { getProject, getProjects, type Localized } from "@/data/projects";
import { dictionaries, type Dictionary } from "@/i18n/dictionaries";
import { isLocale } from "@/i18n/locale";
import { getRepoMeta } from "@/lib/github";
import { pageMetadata } from "@/lib/metadata";
import { CaseIndex } from "@/components/case-index";
import { ExternalLink } from "@/components/links";
import { lineStyle, ProductVisual, Stations, Technologies } from "@/components/project-display";

export const dynamicParams = false;
export function generateStaticParams() { return getProjects().map(({ slug }) => ({ slug })); }

type Props = PageProps<"/[locale]/work/[slug]">;
async function resolveProject(params: Props["params"]) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  return { locale, project };
}

export async function generateMetadata({ params }: Props) {
  const { locale, project } = await resolveProject(params);
  return pageMetadata(locale, project.title + " · " + site.name, project.tagline[locale], "/work/" + project.slug);
}

export default async function ProjectPage({ params }: Props) {
  const { locale, project } = await resolveProject(params);
  const t = dictionaries[locale];
  const cs = project.caseStudy;
  const meta = project.githubUrl ? await getRepoMeta(project.githubUrl) : null;
  const links = (
    <>
      {project.demoUrl && <ExternalLink className="control" href={project.demoUrl}>{t.demo}</ExternalLink>}
      {project.githubUrl && <ExternalLink className="control" href={project.githubUrl}>GitHub</ExternalLink>}
    </>
  );
  type Section = { id: keyof Dictionary["sections"]; body: ReactNode };
  const copy = (id: Section["id"], value?: Localized | Localized[]): Section => ({
    id,
    body: Array.isArray(value)
      ? value.length > 0 && <ul>{value.map((item) => <li key={item.en}>{item[locale]}</li>)}</ul>
      : value && <p>{value[locale]}</p>,
  });
  const sections: Section[] = [
    copy("description", project.description),
    copy("problem", cs?.problem),
    copy("solution", cs?.solution),
    copy("architecture", cs?.architecture),
    copy("decisions", cs?.decisions),
    { id: "screenshots", body: project.screenshots.length > 0 && (
      <div className="screenshots">
        {project.screenshots.map(({ src, alt }) => (
          <figure className="product-image" key={src}>
            <Image src={src} alt={alt[locale]} fill sizes="(max-width: 800px) 100vw, 65vw" />
          </figure>
        ))}
      </div>
    ) },
    copy("testing", cs?.testing),
    copy("learnings", cs?.learnings),
    copy("currentStatus", cs?.currentStatus),
  ].filter(({ body }) => Boolean(body)) as Section[];
  const all = getProjects();
  const index = all.findIndex(({ slug }) => slug === project.slug);

  return (
    <article className="case" data-planned={project.status === "planned"} style={lineStyle(project)}>
      <header className="case-header">
        <div className="shell">
          <h1>{project.title}</h1>
          <p className="tagline">{project.tagline[locale]}</p>
          <div className="case-tags">
            <span className="status">{t.statuses[project.status]}</span>
            <span>{t.categories[project.category]}</span>
            {meta && (meta.language || meta.pushedAt) && <p className="datum repo-meta">
              {meta.language}{meta.language && meta.pushedAt && " · "}
              {meta.pushedAt && <time dateTime={meta.pushedAt}>{t.updated} {new Intl.DateTimeFormat(locale, { dateStyle: "medium", timeZone: "UTC" }).format(new Date(meta.pushedAt))}</time>}
            </p>}
          </div>
          {project.line.stations.length > 0 && <Stations project={project} locale={locale} />}
          {project.technologies.length > 0 && <Technologies items={project.technologies} />}
          {(project.githubUrl || project.demoUrl) && <div className="actions">{links}</div>}
          {project.status !== "planned" && <ProductVisual project={project} locale={locale} />}
        </div>
      </header>
      <div className="shell case-grid">
        <CaseIndex label={t.index} sections={sections.map(({ id }) => ({ id, label: t.sections[id] }))} />
        <div className="case-content">
          {sections.map(({ id, body }) => <section id={id} key={id} aria-labelledby={id + "-title"}><h2 id={id + "-title"}>{t.sections[id]}</h2>{body}</section>)}
        </div>
      </div>
      <nav className="shell case-pagination" aria-label={t.work}>
        {all[index - 1] && <a href={"/" + locale + "/work/" + all[index - 1].slug}><ArrowLeft aria-hidden size={20} /><span><small>{t.previous}</small>{all[index - 1].title}</span></a>}
        {all[index + 1] && <a href={"/" + locale + "/work/" + all[index + 1].slug}><span><small>{t.next}</small>{all[index + 1].title}</span><ArrowRight aria-hidden size={20} /></a>}
      </nav>
    </article>
  );
}
