import { notFound } from "next/navigation";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { site } from "@/config/site";
import { featuredProjects, moreProjects, labProjects, type Project } from "@/data/projects";
import { stack } from "@/data/stack";
import { dictionaries } from "@/i18n/dictionaries";
import { isLocale, type Locale } from "@/i18n/locale";
import { pageMetadata } from "@/lib/metadata";
import { ExternalLink, SiteLinks } from "@/components/links";
import { Lab } from "@/components/lab";
import { NetworkMap } from "@/components/network-map";
import { lineStyle, ProductVisual, Stations, Technologies } from "@/components/project-display";

export async function generateMetadata({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  return pageMetadata(locale, site.name + " · " + site.role[locale], t.headline + " " + t.intro);
}

function WorkLine({ project, locale }: { project: Project; locale: Locale }) {
  const t = dictionaries[locale];
  return (
    <article className="work-card" style={lineStyle(project)}>
      <div className="work-stations"><Stations project={project} locale={locale} /></div>
      <div className="work-terminal">
        <div className="work-plaque">
          <h3>{project.title}</h3><span className="status">{t.statuses[project.status]}</span>
        </div>
        <ProductVisual project={project} locale={locale} />
      </div>
      <div className="work-copy">
        <p className="tagline">{project.tagline[locale]}</p>
        {!project.featured && <p>{project.technicalHighlights[0]?.[locale] ?? project.description[locale]}</p>}
        <Technologies items={project.technologies} />
        <div className="actions">
          <a className="control" href={"/" + locale + "/work/" + project.slug}>
            {t.caseStudy}<ArrowUpRight size={18} aria-hidden />
          </a>
          {project.githubUrl && <ExternalLink className="control" href={project.githubUrl}>GitHub</ExternalLink>}
        </div>
      </div>
    </article>
  );
}

export default async function Home({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = dictionaries[locale];
  const lines = [...featuredProjects, ...moreProjects].map((project) => ({
    slug: project.slug,
    label: project.title,
    status: t.statuses[project.status],
    href: "/" + locale + "/work/" + project.slug,
    stations: project.line.stations.map((station) => station[locale]),
    color: project.line.color,
    colorLight: project.line.colorLight,
  }));
  const labLine = {
    label: t.lab + " · " + labProjects.length + " " + t.plannedCount,
    href: "#lab", stations: [], color: labProjects[0]?.line.color ?? "#a7afbf", colorLight: labProjects[0]?.line.colorLight ?? "#555e6e",
  };

  return (
    <>
      <section className="shell hero" aria-labelledby="headline">
        <h1 id="headline">{t.headline}</h1>
        <p className="hero-intro">{site.role[locale]} · {t.intro}</p>
        <div className="actions">
          <a className="control primary" href="#work">{t.explore}<ArrowDown size={18} aria-hidden /></a>
          {site.links.github && <ExternalLink className="control" href={site.links.github}>GitHub<ArrowUpRight size={18} aria-hidden /></ExternalLink>}
        </div>
        <NetworkMap name={t.map} lines={[...lines, labLine]} />
      </section>
      <section id="work" className="shell section" aria-labelledby="selected">
        <h2 id="selected">{t.selected}</h2>
        <div className="featured">{featuredProjects.map((project) => <WorkLine key={project.id} project={project} locale={locale} />)}</div>
      </section>
      <section className="shell section" aria-labelledby="more">
        <h2 id="more">{t.more}</h2>
        <div className="more">{moreProjects.map((project) => <WorkLine key={project.id} project={project} locale={locale} />)}</div>
      </section>
      <section id="lab" className="shell section" aria-labelledby="lab-title">
        <h2 id="lab-title">{t.lab}</h2>
        <Lab locale={locale} projects={labProjects.map(({ slug, title, description, category, status }) => ({ slug, title, description, category, status }))} />
      </section>
      <section id="about" className="shell section" aria-labelledby="about-title">
        <h2 id="about-title">{t.about}</h2>
        <p className="about-copy">{t.aboutText}</p>
      </section>
      <section className="shell section" aria-labelledby="stack-title">
        <h2 id="stack-title">{t.stack}</h2>
        <ul className="stack-legend">
          <li>{t.used}</li>
          <li data-level="learning">{t.learning}</li>
        </ul>
        <div className="stack">
          {stack.map(({ id, items }) => (
            <div key={id}>
              <h3>{t.groups[id]}</h3>
              {(["used", "learning"] as const).map((level) => {
                const technologies = items.filter((item) => item.level === level);
                return technologies.length > 0 && (
                  <ul key={level} data-level={level} aria-label={t[level]}>
                    {technologies.map(({ name }) => <li key={name}>{name}</li>)}
                  </ul>
                );
              })}
            </div>
          ))}
        </div>
      </section>
      <section id="contact" className="shell section contact" aria-labelledby="contact-title">
        <div className="contact-terminal">
          <h2 id="contact-title">{t.contact}</h2>
          <p>{t.contactInvite}</p>
          <div className="actions"><SiteLinks /></div>
        </div>
      </section>
    </>
  );
}
