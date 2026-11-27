import Image from "next/image";
import { Archive, Bell, CalendarDays, ClipboardList, Database, Layers3, ShieldCheck, Sparkles, Tags, Users, Utensils, WifiOff, Workflow, KeyRound, RefreshCw } from "lucide-react";
import type { CSSProperties } from "react";
import type { Project } from "@/data/projects";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";

export function lineStyle(project: Project) {
  return { "--line-night": project.line.color, "--line-day": project.line.colorLight } as CSSProperties;
}

const stationIcons: Record<string, typeof Archive[]> = {
  decisionos: [Users, KeyRound, ShieldCheck, Sparkles],
  restaurantos: [Layers3, Tags, Utensils, Archive],
  fittrack: [WifiOff, Database, ShieldCheck, Archive],
  "mi-dia": [CalendarDays, ClipboardList, RefreshCw, Bell],
};

export function stationIcon(slug: string, index: number) {
  return stationIcons[slug]?.[index] ?? Workflow;
}

export function Stations({ project, locale }: { project: Project; locale: Locale }) {
  return (
    <ul className="stations">
      {project.line.stations.map((station, index) => {
        const Icon = stationIcon(project.slug, index);
        return <li key={station.en}><span className="station-icon"><Icon size={20} aria-hidden /></span>{station[locale]}</li>;
      })}
    </ul>
  );
}

export function Technologies({ items }: { items: readonly string[] }) {
  return <ul className="technologies">{items.map((item) => <li key={item}>{item}</li>)}</ul>;
}

export function ProductVisual({ project, locale }: { project: Project; locale: Locale }) {
  const t = dictionaries[locale];
  const es = locale === "es";
  const { coverImage, screenshots, slug } = project;
  if (coverImage) {
    const alt = screenshots.find(({ src }) => src === coverImage)?.alt[locale] ?? project.tagline[locale];
    return <figure className="product-image"><Image src={coverImage} alt={alt} fill sizes="(max-width: 800px) 100vw, 55vw" /></figure>;
  }
  return (
    <figure className={"product-visual visual-" + slug}>
      <figcaption><span>{t.illustration}</span><span>{t.fiction}</span></figcaption>
      {slug === "decisionos" && (
        <ul className="insight-list">
          {[
            [es ? "Hecho" : "Fact", es ? "Stock sin movimiento" : "Slow-moving stock", "MXN 24,800", es ? "Inventario · julio" : "Inventory · July"],
            [es ? "Hecho" : "Fact", es ? "Margen de la línea A" : "Line A margin", "18%", es ? "Ventas y costos · julio" : "Sales and costs · July"],
            [es ? "Hipótesis" : "Hypothesis", es ? "El flete presiona el margen" : "Freight may reduce margin", "6.2%", es ? "Fletes · ruta norte" : "Freight · north route"],
            [es ? "Hecho" : "Fact", es ? "Facturas vencidas" : "Overdue invoices", "12", es ? "Cuentas por cobrar · julio" : "Receivables · July"],
            [es ? "Sugerencia" : "Suggestion", es ? "Revisar el costo por ruta" : "Review cost per route", "4", es ? "Rutas con margen bajo" : "Low-margin routes"],
          ].map(([type, title, value, source]) => (
            <li key={title}>
              <small>{type}</small>
              <strong>{title}</strong>
              <span className="datum">{value}</span>
              <span className="visual-source">{source}</span>
            </li>
          ))}
        </ul>
      )}
      {slug === "restaurantos" && (
        <>
          <ul className="floor-plan" aria-label={es ? "Plano de ejemplo" : "Example floor plan"}>
            {[
              [es ? "Libre" : "Free", null],
              [es ? "Ocupada" : "Occupied", "$480"],
              [es ? "Pidiendo" : "Ordering", null],
              [es ? "Ocupada" : "Occupied", "$320"],
              [es ? "Libre" : "Free", null],
              [es ? "Ocupada" : "Occupied", "$215"],
            ].map(([state, total], index) => (
              <li key={index} data-occupied={Boolean(total)}>
                <strong>{es ? "Mesa" : "Table"} {index + 1}</strong>
                <span>{state}</span>
                {total && <span className="datum">{total}</span>}
              </li>
            ))}
          </ul>
          <p className="pending-order"><strong>{es ? "Comanda pendiente" : "Pending order"}</strong>
            {es ? "Mesa 3 · 2 tacos al carbón" : "Table 3 · 2 charcoal-grilled tacos"}
          </p>
        </>
      )}
      {slug === "fittrack" && (
        <>
          <p className="visual-heading">{es ? "Sesión en curso" : "Session in progress"}</p>
          <ul className="workout-list">
            {[
              [es ? "Sentadilla" : "Squat", "3 × 8 × 40 kg", es ? "Serie 2 en curso" : "Set 2 in progress"],
              [es ? "Remo" : "Row", "3 × 10 × 25 kg", null],
              [es ? "Press de banca" : "Bench press", "3 × 8 × 30 kg", null],
            ].map(([name, sets, current]) => (
              <li key={name} data-current={Boolean(current)}>
                <strong>{name}</strong><span className="datum">{sets}</span>
                {current && <small>{current}</small>}
              </li>
            ))}
          </ul>
        </>
      )}
      {slug === "mi-dia" && (
        <dl className="agenda-blocks">
          {[
            [es ? "Ahora" : "Now", es ? "Revisar pendientes" : "Review tasks"],
            [es ? "Sigue" : "Next", es ? "Preparar un borrador" : "Prepare a draft"],
            [es ? "Pendiente" : "Pending", es ? "Organizar notas" : "Organize notes"],
            [es ? "Próximamente" : "Upcoming", es ? "Revisión semanal" : "Weekly review"],
          ].map(([label, item]) => <div key={label}><dt>{label}</dt><dd>{item}</dd></div>)}
        </dl>
      )}
    </figure>
  );
}
