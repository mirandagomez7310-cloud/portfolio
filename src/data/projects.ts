export type Localized = { en: string; es: string };

export type ProjectStatus = "planned" | "in-progress" | "in-use" | "live" | "archived";
export type ProjectCategory = "saas" | "operations" | "local-first" | "productivity"
  | "ecommerce" | "landing" | "education" | "dashboard" | "devtool" | "creative";

export type CaseStudy = {
  problem?: Localized;
  solution?: Localized;
  architecture?: Localized;
  decisions?: Localized[];
  testing?: Localized;
  learnings?: Localized[];
  currentStatus?: Localized;
};

export type Project = {
  id: string;
  slug: string;
  title: string;
  tagline: Localized;
  description: Localized;
  category: ProjectCategory;
  status: ProjectStatus;
  technologies: string[];
  features: Localized[];
  technicalHighlights: Localized[];
  coverImage: string | null;
  screenshots: { src: string; alt: Localized }[];
  githubUrl: string | null;
  demoUrl: string | null;
  featured: boolean;
  displayOrder: number;
  line: { color: string; colorLight: string; stations: Localized[] };
  caseStudy: CaseStudy | null;
};

type ProjectInput = Omit<Project, "features" | "technicalHighlights"> &
  Partial<Pick<Project, "features" | "technicalHighlights">>;

const projectDefaults = {
  coverImage: null,
  screenshots: [],
  githubUrl: null,
  demoUrl: null,
};

const work: ProjectInput[] = [
  {
    ...projectDefaults,
    id: "decisionos", slug: "decisionos", title: "DecisionOS",
    category: "saas", status: "in-progress", featured: true, displayOrder: 1,
    tagline: { en: "Business intelligence for Mexican distributors and wholesalers.", es: "Inteligencia de negocio para distribuidoras y mayoristas de México." },
    description: { en: "DecisionOS identifies where money is lost, which products are profitable, which stock ties up capital, and which customers pose a risk.", es: "DecisionOS identifica dónde se pierde dinero, qué productos son rentables, qué inventario inmoviliza capital y qué clientes representan riesgo." },
    technologies: ["Next.js 16","TypeScript strict","Supabase","PostgreSQL","RLS","Supabase Auth","Server Actions","Tailwind 4","shadcn/ui","Zod 4","Vitest","Playwright","pgTAP","Lighthouse CI","GitHub Actions"],
    githubUrl: "https://github.com/mirandagomez7310-cloud/decisionos",
    line: {
      color: "#ff589a", colorLight: "#a8205b",
      stations: [{ en: "Multi-tenant", es: "Multiempresa" }, { en: "Invitations", es: "Invitaciones" }, { en: "Audit log", es: "Auditoría" }, { en: "AI Advisor", es: "Asesor con IA" }],
    },
    caseStudy: {
      problem: { en: "Distributors need to understand margins, inventory and customer risk to decide where to act.", es: "Las distribuidoras necesitan entender sus márgenes, inventario y riesgo de clientes para decidir dónde actuar." },
      solution: { en: "Excel and CSV imports feed rule-based SQL insights that separate facts, hypotheses and evidence-backed suggestions. Email summaries are idempotent.", es: "Las importaciones de Excel y CSV alimentan hallazgos por reglas en SQL que separan hechos, hipótesis y sugerencias con evidencia. Los resúmenes por correo son idempotentes." },
      architecture: { en: "A shared schema uses organization_id, composite foreign keys and RLS that reads memberships for each query. Owner, admin, analyst and viewer permissions are enforced in the database and in each Server Action. Imports are applied as sets in SQL.", es: "Un esquema compartido usa organization_id, claves foráneas compuestas y RLS que consulta memberships en cada operación. Los permisos de owner, admin, analyst y viewer se aplican en la base y en cada Server Action. Las importaciones se aplican por conjuntos en SQL." },
      decisions: [
        { en: "Single-use invitations — Open access once and persist only the token hash.", es: "Invitaciones de un solo uso — Dar acceso una vez y guardar únicamente el hash del token." },
        { en: "Insert-only audit log — Preserve a history of operations.", es: "Auditoría de solo inserción — Conservar un historial de operaciones." },
        { en: "AI Advisor placeholders — The server substitutes calculated metrics so the model never writes figures.", es: "Marcadores del asesor con IA — El servidor sustituye los marcadores por métricas calculadas para evitar cifras generadas por el modelo." },
      ],
      testing: { en: "155 pgTAP assertions for organization isolation, 21 Playwright E2E tests on desktop and mobile, and Vitest. E2E fails on strict nonce-based CSP violations. Lighthouse CI budgets are TBT ≤ 200 ms and LCP ≤ 2.5 s.", es: "155 aserciones pgTAP de aislamiento entre organizaciones, 21 pruebas E2E con Playwright en escritorio y móvil, y Vitest. Las pruebas E2E fallan si se viola la CSP estricta con nonce. Lighthouse CI usa presupuestos de TBT ≤ 200 ms y LCP ≤ 2,5 s." },
      currentStatus: { en: "Phases 0–6 and 7a are complete. The local demo uses fictional data. Public deployment and screenshots are pending.", es: "Las fases 0–6 y 7a están terminadas. La demo local usa datos ficticios. El despliegue público y las capturas están pendientes." },
    },
  },
  {
    ...projectDefaults,
    id: "restaurantos", slug: "restaurantos", title: "restaurantOS",
    githubUrl: "https://github.com/mirandagomez7310-cloud/restaurantos",
    category: "operations", status: "in-use", featured: true, displayOrder: 2,
    tagline: { en: "Daily operations for a family-run restaurant.", es: "Operación diaria para un restaurante familiar." },
    description: { en: "restaurantOS runs daily at La Isla, a charcoal-grill restaurant in Cuautitlán Izcalli. Three people use it from Android phones while on their feet.", es: "restaurantOS se usa a diario en La Isla, una parrilla al carbón en Cuautitlán Izcalli. Tres personas lo usan de pie desde teléfonos Android." },
    technologies: ["React 19","Vite","TypeScript","React Router","TanStack Query","Supabase","PostgreSQL","RLS","Supabase Auth","RPC","CSS Modules","Zod","Vitest","Playwright","GitHub Actions"],
    line: {
      color: "#ff913f", colorLight: "#984300",
      stations: [{ en: "Floor plan", es: "Plano del salón" }, { en: "Tickets", es: "Cuentas" }, { en: "Kitchen orders", es: "Comandas" }, { en: "Nightly backup", es: "Respaldo nocturno" }],
    },
    caseStudy: {
      problem: { en: "Staff kept tickets in their heads, mixed tips with sales, and counted family meals as revenue. At closing, it was hard to tell whether the day was profitable.", es: "El equipo llevaba las cuentas de memoria, mezclaba propinas con ventas y contaba el consumo familiar como ingreso. Al cierre era difícil saber si el día había dejado ganancias." },
      solution: { en: "An editable floor plan connects table tickets, options and extras with printed kitchen orders. The system also handles opening, closing and the catalog.", es: "Un plano editable conecta las cuentas por mesa, las opciones y los extras con comandas impresas. El sistema también gestiona la apertura, el cierre y el catálogo." },
      architecture: { en: "Critical operations run as PostgreSQL functions with idempotent IDs. Nightly pg_dump backups are restored in temporary PostgreSQL, verified by comparing rows, encrypted with age, and monitored by email on failure.", es: "Las operaciones críticas usan funciones de PostgreSQL con IDs idempotentes. Cada noche se restaura el respaldo de pg_dump en PostgreSQL temporal, se comparan filas, se cifra con age y se avisa por correo si falla." },
      decisions: [
        { en: "Model-level rules — Prevent invalid entries and show missing values explicitly.", es: "Reglas en el modelo — Evitar registros inválidos y mostrar explícitamente los datos faltantes." },
        { en: "Idempotent operations — A double tap must never duplicate a record.", es: "Operaciones idempotentes — Un doble toque no debe duplicar un registro." },
        { en: "One-handed operation — Large targets, AA contrast and states distinguished by more than color support use while standing.", es: "Uso con una mano — Los objetivos amplios, el contraste AA y las señales adicionales al color facilitan el uso de pie." },
      ],
      currentStatus: { en: "Daily use is ongoing. The next approved stages cover multi-business operation, payments with tips tracked separately, and a dashboard to inform the January 2027 decision on renewing the premises.", es: "El sistema sigue en uso diario. Las siguientes etapas aprobadas cubren la operación multinegocio, cobros con propinas separadas y un tablero que apoyará la decisión de enero de 2027 sobre renovar el local." },
    },
  },
  {
    ...projectDefaults,
    id: "fittrack", slug: "fittrack", title: "FitTrack",
    githubUrl: "https://github.com/mirandagomez7310-cloud/fittrack",
    category: "local-first", status: "in-progress", featured: false, displayOrder: 3,
    tagline: { en: "Offline workout logging with a portable backup.", es: "Registro de entrenamientos sin conexión con respaldo portable." },
    description: { en: "A workout log designed around recording a three-exercise session in under a minute and keeping the data recoverable.", es: "Registro diseñado para anotar una sesión de tres ejercicios en menos de un minuto y mantener los datos recuperables." },
    technologies: ["React 19","Vite","TypeScript","Dexie","Zod","Vitest","Playwright","GitHub Actions"],
    line: {
      color: "#68de91", colorLight: "#216a3d",
      stations: [{ en: "Offline", es: "Sin conexión" }, { en: "IndexedDB", es: "IndexedDB" }, { en: "CSP tested", es: "CSP probada" }, { en: "Backup", es: "Respaldo" }],
    },
    caseStudy: {
      architecture: { en: "IndexedDB via Dexie stores data locally without an account or server. A service worker enables offline use, and Zod validates backup imports.", es: "IndexedDB mediante Dexie guarda datos localmente sin cuenta ni servidor. Un service worker permite el uso sin conexión y Zod valida la importación de respaldos." },
      decisions: [
        { en: "Local network support — IDs avoid crypto.randomUUID so the app can run over local HTTP.", es: "Compatibilidad con la red local — Los IDs evitan crypto.randomUUID para que la app funcione sobre HTTP local." },
      ],
      testing: { en: "Vitest covers the domain independently of the UI. An offline E2E test verifies strict CSP.", es: "Vitest cubre el dominio por separado de la interfaz. Una prueba E2E sin conexión verifica la CSP estricta." },
      currentStatus: { en: "In development.", es: "En desarrollo." },
    },
  },
  {
    ...projectDefaults,
    id: "mi-dia", slug: "mi-dia", title: "Mi Día",
    category: "productivity", status: "in-progress", featured: false, displayOrder: 4,
    tagline: { en: "A personal planner for what’s now, next and due.", es: "Organización personal para lo de ahora, lo que sigue y las fechas próximas." },
    description: { en: "A PWA that brings together tasks, habits, projects, a calendar and a weekly review. It flags when there are too many pending items.", es: "Una PWA que reúne tareas, hábitos, proyectos, agenda y revisión semanal. Señala cuando hay demasiados pendientes." },
    technologies: ["React 19","Vite","TypeScript","Dexie","Supabase","Service Worker","Web Push","Zod","Vitest","Playwright"],
    line: {
      color: "#f9cd55", colorLight: "#785500",
      stations: [{ en: "Now", es: "Ahora" }, { en: "Habits", es: "Hábitos" }, { en: "Sync", es: "Sincronía" }, { en: "Push", es: "Avisos" }],
    },
    caseStudy: {
      architecture: { en: "Dexie keeps data local-first, with Supabase sync that resolves conflicts while preserving local edits. Web Push is limited to known providers. Backups run weekly.", es: "Dexie mantiene los datos en local y la sincronía con Supabase resuelve conflictos preservando cambios locales. Web Push se limita a proveedores conocidos. El respaldo es semanal." },
      testing: { en: "Tests verify conflict resolution and protection of local changes.", es: "Las pruebas verifican la resolución de conflictos y la preservación de cambios locales." },
      currentStatus: { en: "In development.", es: "En desarrollo." },
    },
  },
];

const concepts = [
  ["Éther", "ether", "ecommerce", { en: "Luxury fragrance e-commerce.", es: "Comercio electrónico de perfumería de lujo." }],
  ["Nexus", "nexus", "landing", { en: "Landing page for an AI startup.", es: "Página de presentación de una startup de IA." }],
  ["Atlas", "atlas", "education", { en: "Geography learning app.", es: "Aplicación para aprender geografía." }],
  ["Flux", "flux", "dashboard", { en: "Personal finance dashboard.", es: "Tablero de finanzas personales." }],
  ["JSON Studio", "json-studio", "devtool", { en: "Developer tool for JSON.", es: "Herramienta de desarrollo para JSON." }],
  ["VOID", "void", "ecommerce", { en: "Streetwear e-commerce.", es: "Comercio electrónico de moda urbana." }],
  ["Cosmos", "cosmos", "creative", { en: "Interactive 3D experience.", es: "Experiencia interactiva en 3D." }],
  ["Pulse", "pulse", "devtool", { en: "API monitoring platform.", es: "Plataforma de monitoreo de APIs." }],
] as const satisfies readonly (readonly [string, string, ProjectCategory, Localized])[];

const planned: ProjectInput[] = concepts.map(([title, slug, category, description], index) => ({
  ...projectDefaults,
  id: slug, slug, title, category, description, tagline: description,
  status: "planned",
  featured: false,
  displayOrder: work.length + index + 1,
  technologies: [],
  line: { color: "#a7afbf", colorLight: "#555e6e", stations: [] },
  caseStudy: { currentStatus: { en: "Concept — not started", es: "Concepto, sin empezar" } },
}));

const projects = [...work, ...planned].map((project): Project => ({
  ...project,
  features: project.features ?? project.line.stations,
  technicalHighlights: project.technicalHighlights ?? [project.caseStudy?.architecture, project.caseStudy?.testing]
    .filter((highlight): highlight is Localized => highlight !== undefined),
})).sort((a, b) => a.displayOrder - b.displayOrder);
for (const key of ["slug", "displayOrder"] as const) {
  if (new Set(projects.map((project) => project[key])).size !== projects.length) {
    throw new Error("Duplicate project " + key);
  }
}

export const getProjects = () => [...projects];
export const getProject = (slug: string) => projects.find((project) => project.slug === slug);
export const featuredProjects = projects.filter((project) => project.featured);
export const moreProjects = projects.filter((project) => !project.featured && project.status !== "planned");
export const labProjects = projects.filter((project) => project.status === "planned");
