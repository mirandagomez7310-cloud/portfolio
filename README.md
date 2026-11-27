# Portafolio de Miranda

Portafolio bilingüe de ingeniería de software. El mapa conecta cuatro productos reales con sus casos de estudio. El laboratorio reúne conceptos en planeación.

## Stack y estructura

Next.js 16 (App Router y generación estática), TypeScript estricto, Tailwind CSS 4, Motion y Lucide. Las rutas de contenido viven en `src/app/[locale]`, los componentes en `src/components` y los textos de interfaz en `src/i18n`. Los datos de proyectos y tecnologías se editan en `src/data`.

## Desarrollo

Usa Node.js 24 y Corepack.

| Comando | Función |
| --- | --- |
| `corepack pnpm install --frozen-lockfile` | Instalar dependencias del lockfile |
| `corepack pnpm dev` | Iniciar el servidor de desarrollo |
| `corepack pnpm lint` | Revisar el código con ESLint |
| `corepack pnpm typecheck` | Generar los tipos de rutas y verificar TypeScript |
| `corepack pnpm build` | Generar el sitio de producción |
| `corepack pnpm start` | Servir el build |

## Agregar un proyecto

Edita `src/data/projects.ts`. Usa un `slug` y un `displayOrder` únicos. Completa la descripción y las estaciones en inglés y español, y define el color de línea para ambos temas. Usa `featured` para destacar un proyecto real o `planned` para incluir un concepto en el Lab.

Guarda las imágenes en `public/projects/<slug>/` y registra sus rutas y textos alternativos localizados. Si el repositorio es privado, conserva `githubUrl: null`. Cuando el repositorio se haga público en GitHub, cambia `githubUrl` a su URL pública. El detalle consulta metadatos públicos y los omite cuando la API falla.

## Datos personales y despliegue

Edita el nombre, el rol y los enlaces en `src/config/site.ts`. Los enlaces con valor `null` se ocultan.

En Vercel, importa el repositorio y selecciona Next.js como framework. Vercel detecta pnpm mediante el campo `packageManager`. Los metadatos, el sitemap y robots usan sola la URL de producción de Vercel (`VERCEL_PROJECT_PRODUCTION_URL`); define `NEXT_PUBLIC_SITE_URL` solo si quieres forzar otra (p. ej. un dominio propio antes de asignarlo). Consulta `.env.example` para la configuración local.

## English summary

Miranda’s bilingual engineering portfolio presents four real products as transit lines, with technical case studies and a lab for planned concepts. The site uses statically generated Next.js routes and keeps project data, interface translations and personal links in dedicated source files.
