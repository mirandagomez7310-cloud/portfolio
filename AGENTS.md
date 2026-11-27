<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# portfolio

Portafolio de Miranda (Next.js 16, TypeScript strict, Tailwind 4, Motion, Lucide, pnpm vía `corepack pnpm`).

## Flujo
Claude Code decide, escribe briefs en `docs/tasks/`, revisa, valida y hace commits. Codex ejecuta cada brief y deja `corepack pnpm lint`, `typecheck` y `build` en verde. Codex no escribe en `.git`.

## Reglas
- Hechos del producto en `PRODUCT.md`; dirección visual en `.impeccable/surfaces/` (y `DESIGN.md` cuando exista). No inventes métricas, experiencia, repos ni estadísticas.
- Proyectos solo en `src/data/projects.ts`; datos personales solo en `src/config/site.ts`.
- Repos privados no se enlazan (`githubUrl: null`). Sin tokens ni secretos.
- Sin dependencias nuevas sin aprobación.
