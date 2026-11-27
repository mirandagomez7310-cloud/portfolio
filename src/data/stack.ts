const used = (...names: string[]) => names.map((name) => ({ name, level: "used" as const }));
export const stack = [
  { id: "frontend", items: used("TypeScript", "React", "Next.js", "Vite", "Astro", "Tailwind CSS", "shadcn/ui", "Motion", "GSAP", "React Router", "TanStack Query", "Zod") },
  { id: "backend", items: [...used("Node.js", "Server Actions", "Supabase Auth"), { name: "Express", level: "learning" }] },
  { id: "databases", items: [...used("PostgreSQL", "Supabase", "RLS", "IndexedDB/Dexie"), { name: "SQLite", level: "learning" }] },
  { id: "testing", items: used("Vitest", "Playwright", "pgTAP", "Lighthouse CI") },
  { id: "devops", items: used("GitHub Actions", "Vercel") },
  { id: "tools", items: used("Git", "pnpm", "oxlint", "Prettier", "Claude Code", "Codex") },
] as const;
