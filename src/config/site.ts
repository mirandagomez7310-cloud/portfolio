export const site = {
  name: "Miranda",
  role: { en: "Systems Engineer", es: "Ingeniera en Sistemas" },
  // Vercel sets VERCEL_PROJECT_PRODUCTION_URL (no protocol) at build time; NEXT_PUBLIC_SITE_URL overrides it.
  url: process.env.NEXT_PUBLIC_SITE_URL
    ?? (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000"),
  githubUser: "mirandagomez7310-cloud",
  links: {
    github: "https://github.com/mirandagomez7310-cloud",
    linkedin: null as string | null,
    email: null as string | null,
  },
} as const;
