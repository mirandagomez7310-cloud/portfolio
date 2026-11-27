# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **Reclutadores técnicos:** revisan en minutos si Miranda sabe construir producto real; buscan criterio, calidad y pruebas, no adjetivos.
- **Clientes potenciales** (negocios pequeños y medianos en México): quieren ver software que resolvió un problema de negocio parecido al suyo.
- **Colaboradores:** desarrolladores o diseñadores que evalúan cómo trabaja y qué stack domina.

## Product Purpose

Portafolio de Miranda presentado como estudio digital independiente: muestra productos reales (SaaS, apps local-first, PWA) con casos de estudio técnicos, y un laboratorio de proyectos planeados. Éxito: un visitante entiende en segundos qué construye Miranda, abre un caso de estudio y sale con una razón concreta para contactarla.

## Positioning

Software hecho para negocios y personas reales en México, con disciplina de ingeniería verificable: especificaciones escritas, trabajo por fases con agentes de IA (Claude Code), tipos estrictos, E2E, RLS probada en la base de datos y CI. Cada afirmación del sitio se puede comprobar en el código.

## Operating Context

- Visitas desde un enlace en CV, LinkedIn o GitHub; escritorio para reclutadores, móvil para clientes.
- Bilingüe: inglés y español (México), con selector de idioma.

## Capabilities and Constraints

- Next.js App Router, TypeScript strict, Tailwind, Motion, Lucide, pnpm, Vercel.
- Proyectos centralizados en `src/data/projects.ts`; datos personales en `src/config/site.ts`.
- Estados de proyecto: Planned, In Progress, In Use, Live, Archived.
- Repos públicos (2026-11-26): `decisionos`, `restaurantos`, `fittrack` y `portfolio`. `mi-dia` queda privado a propósito (contiene la rutina personal de Miranda) y no se enlaza.
- LinkedIn y correo: sin definir; ocultos hasta configurarse.
- Metadatos de GitHub solo de la API pública, con fallback si no responde. Nunca tokens.

## Brand Commitments

- Nombre visible: «Miranda». Ingeniera en Sistemas.
- Headline confirmado: "Building digital experiences that solve real problems."
- Referencias de nivel (no de mundo): Linear, Vercel, Awwwards. Dark como modo principal, light opcional. Bento grids pedidos.

## Evidence on Hand

- DecisionOS: fases 0–6 y 7a terminadas (multi-tenant, organizaciones, miembros, invitaciones de un solo uso, auditoría insert-only, CSP con nonce, importación Excel/CSV, insights en SQL, correo, Advisor con IA); 155 aserciones pgTAP, 21 E2E Playwright, Lighthouse CI con presupuestos TBT ≤ 200 ms y LCP ≤ 2,5 s (README del repo). Demo solo local; sin despliegue público todavía.
- restaurantOS: se usa a diario en La Isla (restaurante familiar, Cuautitlán Izcalli); salón, cuentas, comandas, apertura/cierre, respaldo nocturno verificado. Apoya la decisión de renovar el local en enero de 2027.
- FitTrack: local-first con IndexedDB (Dexie), offline, CSP estricta probada en E2E, respaldo con validación Zod.
- Mi Día: PWA, hábitos, agenda, revisión semanal, sincronía con Supabase, Web Push.
- No hay capturas reales: placeholders identificados como tales. No existen métricas comerciales, clientes externos, testimonios ni certificaciones: no inventar.

## Product Principles

- Probar, no afirmar: cada claim enlaza a código, test o decisión real.
- Los proyectos reales mandan; el Lab es claramente "Planned".
- Nada aparenta funcionar si no funciona: sin botones ni enlaces muertos.
- Privacidad: datos ficticios en demos; nada personal de Mi Día.

## Accessibility & Inclusion

WCAG 2.2 AA, navegación por teclado completa y respeto a prefers-reduced-motion.
