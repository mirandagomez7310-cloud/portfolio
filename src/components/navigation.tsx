"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import type { Locale } from "@/i18n/locale";

function subscribeTheme(callback: () => void) {
  window.addEventListener("portfolio-theme", callback);
  window.addEventListener("storage", callback);
  return () => {
    window.removeEventListener("portfolio-theme", callback);
    window.removeEventListener("storage", callback);
  };
}

function getTheme() {
  return document.documentElement.dataset.theme === "light";
}

export function Navigation({ locale, menu, theme, sections, children }: {
  locale: Locale;
  menu: string;
  theme: string;
  sections: Record<"work" | "lab" | "about" | "contact", string>;
  children: ReactNode;
}) {
  const pathname = usePathname();
  const home = pathname === "/" + locale || pathname === "/" + locale + "/";
  const caseStudy = pathname.startsWith("/" + locale + "/work/");
  const [current, setCurrent] = useState<string>();
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const menuPanel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (open) menuPanel.current?.querySelector("a")?.focus();
  }, [open]);
  useEffect(() => {
    if (!home) return;
    const targets = Object.keys(sections).map((id) => document.getElementById(id))
      .filter((section) => section !== null);
    const observer = new IntersectionObserver((entries) => {
      const boundary = entries[0]?.rootBounds?.bottom ?? window.innerHeight - 96;
      setCurrent(targets.filter((section) => section.getBoundingClientRect().top <= boundary).at(-1)?.id);
    }, { rootMargin: "0px 0px -96px 0px" });
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [home, sections]);

  const light = useSyncExternalStore(subscribeTheme, getTheme, () => false);
  const other = locale === "en" ? "es" : "en";
  const otherPath = "/" + other + pathname.replace(/^\/(en|es)(?=\/|$)/, "");

  function toggleTheme() {
    const value = light ? "dark" : "light";
    document.documentElement.dataset.theme = value;
    try { localStorage.setItem("theme", value); } catch {}
    window.dispatchEvent(new Event("portfolio-theme"));
  }

  return (
    <nav className="navigation" onKeyDown={(event) => {
      if (event.key === "Escape" && open) {
        setOpen(false);
        button.current?.focus();
      }
    }}>
      <div ref={menuPanel} id="main-menu" className="main-menu" data-open={open} onClick={(event) => {
        if (open && event.target instanceof Element && event.target.closest("a")) {
          setOpen(false);
          button.current?.focus();
        }
      }}>
        <div className="nav-line">
          {Object.entries(sections).map(([id, label]) => (
            <a key={id} href={"/" + locale + "#" + id}
              aria-current={home && id === current ? "location" : caseStudy && id === "work" ? "page" : undefined}>
              {label}
            </a>
          ))}
        </div>
        {children}
      </div>
      <a className="control" href={otherPath} hrefLang={other} lang={other}>
        {other === "es" ? "Español" : "English"}
      </a>
      <button className="control icon-control" type="button" onClick={toggleTheme} aria-label={theme} aria-pressed={light}>
        {light ? <Sun aria-hidden size={18} /> : <Moon aria-hidden size={18} />}
      </button>
      <button className="control menu-toggle" type="button" ref={button} aria-label={menu}
        aria-expanded={open} aria-controls="main-menu" onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden size={20} /> : <Menu aria-hidden size={20} />}
      </button>
    </nav>
  );
}
