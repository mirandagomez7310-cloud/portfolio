"use client";

import { useEffect, useState } from "react";

export function CaseIndex({ label, sections }: { label: string; sections: { id: string; label: string }[] }) {
  const [current, setCurrent] = useState(sections[0]?.id);

  useEffect(() => {
    const targets = sections.map(({ id }) => document.getElementById(id)).filter((el) => el !== null);
    const observer = new IntersectionObserver(() => {
      const threshold = window.innerHeight * 0.42;
      const closest = targets.filter((el) => el.getBoundingClientRect().top <= threshold).at(-1);
      setCurrent((closest ?? targets[0])?.id);
    }, { rootMargin: "-15% 0px -58% 0px" });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections]);

  return (
    <nav className="case-index" aria-label={label}>
      <ol>
        {sections.map((section) => (
          <li key={section.id}>
            <a href={"#" + section.id} aria-current={current === section.id ? "location" : undefined}>{section.label}</a>
          </li>
        ))}
      </ol>
    </nav>
  );
}
