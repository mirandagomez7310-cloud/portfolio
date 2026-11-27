# P1-01 · Portafolio completo (corte único)

Brief para Codex. Proyecto ya creado con create-next-app (Next.js 16.4.6, React 19.3, Tailwind 4, ESLint) y dependencias instaladas: `motion`, `lucide-react`. Gestor: pnpm, se ejecuta como `corepack pnpm <cmd>` (no hay `pnpm` en PATH). **No añadas dependencias.** No escribas en `.git`. UTF-8 sin BOM.

Lee antes: `AGENTS.md` (Next 16 tiene cambios: consulta `node_modules/next/dist/docs/01-app/` para `proxy.ts`, `PageProps`, `generateStaticParams`, `generateMetadata`, `opengraph-image`, `sitemap`, `robots`, `next/font`), `PRODUCT.md` (hechos del producto: **no inventes nada fuera de ahí ni de este brief**) y `.impeccable/surfaces/src-app-locale-page-tsx.md` (contrato de dirección visual: es ley; no copies su texto al código ni al HTML).

Al terminar deben pasar `corepack pnpm lint`, `corepack pnpm typecheck` y `corepack pnpm build`.

## 1. Arquitectura

```
src/
  proxy.ts                       redirige / y rutas sin idioma a /en o /es según Accept-Language (sin librerías; default en)
  config/site.ts                 datos personales y enlaces
  data/projects.ts               modelo tipado + todos los proyectos
  data/stack.ts                  tecnologías por grupo
  i18n/dictionaries.ts           textos de interfaz en/es (objeto tipado; `es` debe cumplir el tipo de `en`)
  lib/github.ts                  metadatos públicos de repos
  app/[locale]/layout.tsx        layout raíz con <html lang>, fuentes, tema, nav, footer
  app/[locale]/page.tsx          home
  app/[locale]/work/[slug]/page.tsx       detalle de proyecto (+ opengraph-image.tsx)
  app/[locale]/not-found.tsx
  app/sitemap.ts, app/robots.ts
  components/…                   componentes reutilizables (sin carpetas vacías ni barrels)
```

- Borra `src/app/page.tsx` y `src/app/layout.tsx` del scaffold (el layout raíz pasa a `[locale]`) y los SVG de ejemplo de `public/`. Ajusta `globals.css`.
- `generateStaticParams` para idiomas y slugs: todo estático (SSG). `dynamicParams = false` en el detalle.
- `package.json`: añade `"typecheck": "next typegen && tsc --noEmit"`.
- `next.config.ts`: `images.remotePatterns` vacío; nada más salvo lo imprescindible.

## 2. Configuración y datos

### `src/config/site.ts`
```ts
export const site = {
  name: "Miranda",
  role: { en: "Systems Engineer", es: "Ingeniera en Sistemas" },
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  githubUser: "mirandagomez7310-cloud",
  links: {
    github: "https://github.com/mirandagomez7310-cloud",
    linkedin: null as string | null, // pendiente: se oculta mientras sea null
    email: null as string | null,
  },
} as const;
```
Todo enlace `null` se oculta en nav, contacto y footer. Documenta `NEXT_PUBLIC_SITE_URL` en `.env.example`.

### `src/data/projects.ts`
Tipos (exporta `Project`, `ProjectStatus`, `ProjectCategory`, `Localized = { en: string; es: string }`):
`id, slug, title, tagline: Localized, description: Localized, category, status, technologies: string[], features: Localized[], technicalHighlights: Localized[], coverImage: string | null, screenshots: { src: string; alt: Localized }[], githubUrl: string | null, demoUrl: string | null, featured: boolean, displayOrder: number, line: { color: string; colorLight: string; stations: Localized[] }, caseStudy: CaseStudy | null`.

`CaseStudy` con secciones opcionales (cada una `Localized` o `Localized[]`): `problem, solution, architecture, decisions (título + porqué), testing, learnings, currentStatus`. El detalle solo pinta las secciones presentes: así una landing del Lab no lleva el mismo caso que un SaaS.

Estados: `"planned" | "in-progress" | "in-use" | "live" | "archived"` con etiquetas en el diccionario (Planned / In Progress / In Use / Live / Archived; En planeación / En desarrollo / En uso / En vivo / Archivado).

Helpers en el mismo archivo: `getProjects()` ordenado por `displayOrder`, `getProject(slug)`, `featuredProjects`, `moreProjects` (reales no destacados), `labProjects` (status planned). Añade un test-free self-check en tiempo de build: si hay slugs o `displayOrder` duplicados, lanza un error al cargar el módulo.

**Proyectos reales** (contenido en/es escrito por ti a partir de estos hechos y de `PRODUCT.md`; tono profesional y sobrio, sin superlativos ni métricas inventadas):

1. **DecisionOS** · `decisionos` · featured · order 1 · category `saas` · status `in-progress` · githubUrl `https://github.com/mirandagomez7310-cloud/decisionos` (único repo público) · demoUrl null · línea rosa mexicano.
   - SaaS B2B de inteligencia de negocio para distribuidoras y mayoristas en México: dónde se pierde dinero, qué productos son rentables, qué inventario inmoviliza capital, qué clientes son riesgo. Separa hechos, hipótesis y sugerencias con evidencia. No es un ERP.
   - Hecho: multi-tenant por esquema compartido (`organization_id` en cada tabla, RLS que lee `memberships` en cada consulta, FKs compuestas), roles owner/admin/analyst/viewer en base y en cada Server Action, invitaciones por enlace de un solo uso (solo se guarda el hash), auditoría insert-only, CSP estricta con nonce y E2E que falla ante violaciones; importación de Excel/CSV aplicada en SQL por conjuntos; insights por reglas en SQL; resúmenes por correo idempotentes; Advisor con IA que nunca escribe cifras (usa marcadores que el servidor sustituye por métricas calculadas).
   - Stack: Next.js 16 (App Router, Server Actions), TypeScript strict, Supabase (Postgres, RLS, Auth), Tailwind 4, shadcn/ui, Zod 4, Vitest, Playwright, pgTAP, Lighthouse CI, GitHub Actions.
   - Testing: 155 aserciones pgTAP de aislamiento entre organizaciones, 21 E2E Playwright (escritorio y móvil), Vitest, Lighthouse CI con presupuestos (TBT ≤ 200 ms, LCP ≤ 2,5 s). Estas cifras son reales; no añadas otras.
   - Estado: fases 0–6 y 7a terminadas; demo local con datos ficticios; aún no desplegado. Pendiente: demo pública con datos ficticios y capturas.
   - Estaciones: Multi-tenant · Invitations · Audit log · AI Advisor.
2. **restaurantOS** · `restaurantos` · featured · order 2 · `operations` · `in-use` · githubUrl null (repo privado) · línea naranja.
   - Sistema para La Isla, restaurante familiar real (parrilla al carbón en Cuautitlán Izcalli): tres personas sin experiencia administrativa, atendiendo de pie desde un Android. Problema: cuentas de memoria, propinas mezcladas con la venta, consumo familiar contado como venta, sin saber si el día ganó o perdió. Objetivo: digitalizar la operación y dar datos reales para decidir en enero de 2027 si se renueva el local.
   - Hoy: plano del salón editable, cuentas por mesa con opciones y extras, comandas a cocina con impresión, apertura y cierre del día, catálogo, respaldo nocturno (pg_dump, restauración probada en Postgres temporal comparando filas, cifrado con age, aviso por correo si falla).
   - Decisiones: evitar el error antes de registrarlo (reglas en el modelo); operaciones críticas como funciones de Postgres con IDs idempotentes (un doble toque no duplica); nunca inventar datos (lo que falta se muestra como falta); diseñado para una mano y de pie (objetivos grandes, AA, estados no solo por color); etapas aprobadas.
   - Stack: React 19, Vite, TypeScript, React Router, TanStack Query, Supabase (Postgres, RLS, Auth, RPC), CSS Modules, Zod, Vitest, Playwright, GitHub Actions.
   - Sigue: núcleo multi-negocio, cobro (efectivo, tarjeta, transferencia, propinas aparte) y tablero para la decisión de enero de 2027. Impacto: sin métricas; describe el impacto como cualitativo y en curso.
   - Estaciones: Floor plan · Tickets · Kitchen orders · Nightly backup.
3. **FitTrack** · `fittrack` · order 3 · `local-first` · `in-progress` · githubUrl null · línea verde.
   - Registrar una sesión de 3 ejercicios en menos de un minuto (meta de diseño, no métrica medida) y no perder nunca un dato. Local-first: sin cuenta ni servidor, IndexedDB (Dexie), offline con service worker, CSP estricta verificada por un E2E offline, respaldo exportable/importable validado con Zod, dominio separado de la UI y probado con Vitest, IDs sin `crypto.randomUUID` para funcionar en http de red local.
   - Stack: React 19, Vite, TypeScript, Dexie, Zod, Vitest, Playwright, GitHub Actions.
   - Estaciones: Offline · IndexedDB · CSP tested · Backup.
4. **Mi Día** · `mi-dia` · order 4 · `productivity` · `in-progress` · githubUrl null · línea amarilla.
   - PWA de organización personal que responde qué toca ahora, qué sigue, qué está pendiente y qué fecha se acerca; une tareas, hábitos, proyectos, agenda y revisión semanal; nunca regaña; avisa con honestidad si hay demasiados pendientes. Local-first (Dexie) con sincronía Supabase que resuelve conflictos sin pisar cambios locales (con tests), Web Push limitado a proveedores conocidos, respaldo semanal. Descripción neutral: **ningún dato personal** (no menciones horarios de sueño, la usuaria ni su vida).
   - Stack: React 19, Vite, TypeScript, Dexie, Supabase, Service Worker, Web Push, Zod, Vitest, Playwright.
   - Estaciones: Now · Habits · Sync · Push.

**Lab** (todos `planned`, `featured: false`, sin repo ni demo, caseStudy solo con `currentStatus` "Concept — not started"/"Concepto, sin empezar"; una línea de descripción en/es sin prometer funciones concretas):
Éther (`ether`, luxury fragrance e-commerce, `ecommerce`) · Nexus (`nexus`, AI startup landing, `landing`) · Atlas (`atlas`, geography learning app, `education`) · Flux (`flux`, personal finance dashboard, `dashboard`) · JSON Studio (`json-studio`, developer tool, `devtool`) · VOID (`void`, streetwear e-commerce, `ecommerce`) · Cosmos (`cosmos`, interactive 3D experience, `creative`) · Pulse (`pulse`, API monitoring platform, `devtool`). `technologies: []`.

### `src/data/stack.ts`
Grupos Frontend, Backend, Databases, Testing, DevOps, Development Tools; cada tecnología con `level: "used" | "learning"`.
- used: TypeScript, React, Next.js, Vite, Astro, Tailwind CSS, shadcn/ui, Motion, GSAP, React Router, TanStack Query, Zod · Node.js, Server Actions, Supabase Auth · PostgreSQL, Supabase, RLS, IndexedDB/Dexie · Vitest, Playwright, pgTAP, Lighthouse CI · GitHub Actions, Vercel · Git, pnpm, oxlint, Prettier, Claude Code, Codex.
- learning: Express, SQLite.
La UI distingue ambos niveles con texto (no solo color).

### `src/lib/github.ts`
`getRepoMeta(url)`: si la URL es `https://github.com/<owner>/<repo>`, hace `fetch("https://api.github.com/repos/<owner>/<repo>", { next: { revalidate: 86400 }, signal: AbortSignal.timeout(4000), headers: { Accept: "application/vnd.github+json" } })` y devuelve `{ language, pushedAt }` o `null` ante cualquier error, 404 o repo `private`. Sin token. Nunca rompe el build ni la página: si es null, no se muestra nada. Mostrar `language` y "Updated <fecha>" formateada con `Intl.DateTimeFormat(locale)`. No muestres estrellas ni commits.

## 3. Páginas y secciones

Inglés y español completos; selector de idioma en la nav que lleva a la misma ruta en el otro idioma.

**Nav** (sticky, franja de línea): identidad «Miranda», Work, The Lab, About, Contact (anclas en home; desde el detalle, enlaces a `/<locale>#…`), GitHub (externo), idioma, tema. Menú móvil accesible (botón con `aria-expanded`, Escape cierra, foco gestionado).

**Tema**: dark por defecto; light opcional; guarda en `localStorage`; script inline mínimo en `<head>` para evitar parpadeo (`suppressHydrationWarning` en `<html>`); dark es el default aunque el sistema sea light; la elección guardada del usuario manda. El botón tiene `aria-label` y `aria-pressed`.

**Home**:
1. Hero = FIRST VIEWPORT del contrato. Headline fijo "Building digital experiences that solve real problems." (en es: "Construyo experiencias digitales que resuelven problemas reales."). Presentación breve (en/es) a partir de Brand Commitments + Positioning de `PRODUCT.md`. Botones: Explore work → `#work`; GitHub. Mapa de red en SVG: un riel por proyecto real + riel discontinuo del Lab; cada término es un `<a>` al caso de estudio con nombre y estado; las estaciones con etiqueta. El SVG no puede ser la única vía: los mismos enlaces existen como texto accesible.
2. Selected Work (`#work`): DecisionOS y restaurantOS en composiciones amplias, cada una con su color de línea dominando la placa: tagline, estaciones con pictograma Lucide en placa cuadrada redondeada, stack, visual del producto (ver Imágenes), enlace al caso de estudio, repo si existe. No dos tarjetas iguales: DecisionOS más grande.
3. More Projects: FitTrack y Mi Día en bento secundario con sus particularidades técnicas.
4. The Lab (`#lab`): rieles discontinuos. Filtros por categoría y estado (componente cliente; botones con `aria-pressed`, contador de resultados con `aria-live="polite"`, estado vacío con botón para limpiar filtros). Las opciones salen de los datos; un grupo con menos de 2 opciones se muestra como etiqueta, no como filtro. Cada item muestra badge "Planned" y enlaza a su detalle.
5. About (`#about`): presentación personal centrada en software, IA, diseño y producto, solo con hechos de `PRODUCT.md`. Sin empresas, años, certificaciones ni credenciales.
6. Tech Stack: grupos de `stack.ts`, used vs learning.
7. Contact (`#contact`) y Footer: enlaces de `site.links` no nulos; si solo queda GitHub, muestra solo GitHub.

**Detalle `/[locale]/work/[slug]`**: cabecera con color de línea, título, tagline, estado, categoría, tecnologías, botones Demo / GitHub solo si hay URL, y metadatos de GitHub si los hay. Diagrama vertical de línea como índice (cada sección presente es una estación; la actual se ilumina con IntersectionObserver; en móvil, índice horizontal desplazable o colapsado). Secciones en este orden, solo si existen: Description, Problem, Solution, Architecture, Technical decisions, Technologies, Screenshots, Testing, Learnings, Current status, links. Pie con anterior/siguiente proyecto.
- `generateMetadata`: title, description, canonical y `alternates.languages` (en, es), Open Graph y Twitter por proyecto. `opengraph-image.tsx` con `ImageResponse` de `next/og`: fondo del tema oscuro, riel del color del proyecto, título y tagline (sin fuentes remotas si complica; usa la por defecto).
- Home: metadata propia y OG general (`app/[locale]/opengraph-image.tsx`).
- `sitemap.ts` con todas las rutas en ambos idiomas; `robots.ts` permitiendo todo.

## 4. Imágenes

No hay capturas reales. `coverImage: null`, `screenshots: []` en todos. Crea un componente `ProductVisual` que, si no hay imagen, dibuja un esquema SVG/CSS del producto en el color de su línea (p. ej. DecisionOS: tabla de insights con etiquetas Fact/Hypothesis/Suggestion; restaurantOS: plano de 6 mesas; FitTrack: series y kg; Mi Día: Now/Next), con datos claramente ficticios y una etiqueta visible "Illustration · not a real screenshot" / "Ilustración · no es una captura real". Si hay imagen, `next/image` con `sizes` correctos y `alt` localizado. En la sección Screenshots vacía, el texto "Screenshots coming soon"/"Capturas próximamente", sin huecos grises.

## 5. Diseño (resumen; manda el contrato)

- Tokens en `globals.css` con `@theme` de Tailwind 4 y variables para dark (default, `[data-theme=dark]`) y light. Fondo noche azul-negro tintado (no `#000`), texto blanco roto. Colores de línea estilo Metro CDMX, verificados con contraste AA donde lleven texto (si el texto va sobre la línea, elige blanco o negro según contraste); versión `colorLight` más oscura para el tema claro.
- Fuentes con `next/font/google`: Unbounded (display; titulares, términos de línea), Figtree (texto), JetBrains Mono (solo datos: fechas, conteos, versiones). Display máx. 6rem, tracking ≥ -0.04em, medida de texto 65–75ch.
- Prohibido: eyebrows/kickers sobre títulos, números de sección 01/02, texto con degradado, glass decorativo, barras laterales de color en cajas redondeadas, sombras duras, tarjetas iguales de icono+título+texto como estructura, emojis como iconos, mono como disfraz.
- Tematiza también selección de texto, caret, focus ring (visible, 2px, color de línea o acento), scrollbar y subrayados.
- Motion (`motion/react`) con `<MotionConfig reducedMotion="user">`: dibujo inicial de rieles (stroke-dashoffset, ~700 ms, expo-out, escalonado) y foco de línea (la línea enfocada sube y las demás bajan a ~35 % de opacidad) en hover y `:focus-visible`; transición de layout en los filtros del Lab. Todo visible por defecto: sin JS el contenido se ve. Con `prefers-reduced-motion`, sin animación.
- Responsive: 360, 768, 1024, 1440. Rieles horizontales en escritorio, verticales en móvil. Sin desbordes con el texto en español (más largo).

## 6. Calidad

- HTML semántico (`header`, `nav`, `main`, `section` con `aria-labelledby`, `article`, `footer`), un solo `h1` por página, saltar al contenido, foco visible, objetivos ≥ 44 px, contraste AA en ambos temas.
- Sin enlaces rotos ni botones que no hagan nada. Enlaces externos con `rel="noopener noreferrer"` y `target="_blank"` solo para externos.
- Componentes servidor por defecto; `"use client"` solo en tema, idioma (si hace falta), menú móvil, filtros del Lab, índice con IntersectionObserver y animaciones.

## 7. CI y documentación

- `.github/workflows/ci.yml`: en push y PR; `pnpm/action-setup` (versión del campo `packageManager`), Node 24, `pnpm install --frozen-lockfile`, `pnpm lint`, `pnpm typecheck`, `pnpm build`.
- `README.md` profesional en español con resumen en inglés: qué es, stack, estructura, scripts, **cómo agregar un proyecto** (editar `src/data/projects.ts`, imágenes en `public/projects/<slug>/`, color de línea y estaciones), cómo configurar datos personales (`src/config/site.ts`), cómo hacer público un repo privado (cambiar `githubUrl`) y **despliegue en Vercel** (importar repo, framework Next.js, `pnpm` detectado por `packageManager`, variable `NEXT_PUBLIC_SITE_URL`).

## 8. Entrega

Responde con: archivos creados/modificados, resultado de lint/typecheck/build y cualquier hecho que hayas tenido que suponer.
