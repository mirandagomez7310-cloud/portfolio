"use client";

import { useState } from "react";
import { motion, MotionConfig, useReducedMotion } from "motion/react";
import type { Project } from "@/data/projects";
import { dictionaries } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/locale";

type LabProject = Pick<Project, "slug" | "title" | "description" | "category" | "status">;

function Filters<Value extends string>({ label, all, options, selected, set, labels }: {
  label: string; all: string; options: Value[]; selected: Value | null;
  set: (option: Value | null) => void; labels: Record<Value, string>;
}) {
  return (
    <fieldset>
      <legend>{label}</legend>
      {options.length < 2 ? options.map((option) => <span key={option}>{labels[option]}</span>) : (
        <div className="filter-options">
          <button type="button" className="control" aria-pressed={selected === null} onClick={() => set(null)}>{all}</button>
          {options.map((option) => (
            <button key={option} type="button" className="control" aria-pressed={selected === option} onClick={() => set(option)}>{labels[option]}</button>
          ))}
        </div>
      )}
    </fieldset>
  );
}

export function Lab({ locale, projects }: { locale: Locale; projects: LabProject[] }) {
  const t = dictionaries[locale];
  const [category, setCategory] = useState<Project["category"] | null>(null);
  const [status, setStatus] = useState<Project["status"] | null>(null);
  const reduced = useReducedMotion();
  const categories = [...new Set(projects.map((project) => project.category))];
  const statuses = [...new Set(projects.map((project) => project.status))];
  const results = projects.filter((project) =>
    (!category || category === project.category) && (!status || status === project.status));

  return (
    <MotionConfig reducedMotion="user">
      <div className="filters">
        <Filters label={t.category} all={t.all} options={categories} selected={category} set={setCategory} labels={t.categories} />
        <Filters label={t.status} all={t.all} options={statuses} selected={status} set={setStatus} labels={t.statuses} />
      </div>
      <p className="datum" aria-live="polite">{results.length} {t.results}</p>
      {results.length === 0 && <div><p>{t.empty}</p><button type="button" className="control" onClick={() => { setCategory(null); setStatus(null); }}>{t.clear}</button></div>}
      <ul className="lab-lines">
        {results.map((project) => (
          <motion.li key={project.slug} layout={reduced ? false : "position"} transition={{ duration: 0.26 }}>
            <a href={"/" + locale + "/work/" + project.slug}>
              <strong>{project.title}</strong><span className="lab-rail" aria-hidden /><span className="status">{t.statuses[project.status]}</span>
            </a>
            <p>{project.description[locale]}</p>
          </motion.li>
        ))}
      </ul>
    </MotionConfig>
  );
}
