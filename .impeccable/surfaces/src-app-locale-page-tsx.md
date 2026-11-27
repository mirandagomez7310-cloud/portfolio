---
version: 1
slug: "src-app-locale-page-tsx"
primary_target: "src/app/[locale]/page.tsx"
related_targets: ["src/app/[locale]/work/[slug]/page.tsx"]
---

# Surface: portfolio (home, project detail, lab)

Mode: Experience (the work leads). Audience: recruiters, SMB clients in Mexico, collaborators. Job: understand in seconds what Miranda builds, open a case study, leave with a reason to contact. Proof: real repos, tests, decisions; no invented metrics. Bilingual EN/ES.

## Direction contract

THESIS: The studio's work is a transit network in Lance Wyman's Metro CDMX sign language: every product is a coloured line, its features are stations with pictograms, planned work is drawn as a dashed "line under construction". Refuses the category default of headline + equal project-card grid.

OWN-WORLD: Night platform ground (deep blue-black, tinted, never pure #000), off-white signage type. Saturated line colours own whole rails and plaques: DecisionOS rosa mexicano, restaurantOS orange, FitTrack green, Mi Día yellow; Lab lines dashed neutral grey. Rounded-square station plaques with one Lucide pictogram each; thick rails (8–12px) with round station dots; pill termini carrying line names. Wide rounded geometric display face (Unbounded), humane sans body (Figtree), mono only for data (versions, counts, dates). Light theme = daylight signage: white ground, same lines darkened for AA.

STORY: Visitor sees the network, reads the headline, follows the thickest line (DecisionOS) into its case study, browses the other lines, scans the Lab's dashed lines, ends at contact/GitHub.

FIRST VIEWPORT: Line-strip nav on top. Headline "Building digital experiences that solve real problems." large, left, top third. Primary actions "Explore work" (to #work) and "GitHub" directly under it. Lower two thirds: full-width network map, four horizontal coloured rails left→right, DecisionOS thickest and top, each ending in a pill terminus (project name + status) that links to its case study, 3–4 labelled stations per line; one dashed grey rail "The Lab · 8 planned". Mobile: rails turn vertical, stacked.

FORM: Wyman Metro CDMX wayfinding system; position 1 of my ordered list (chosen as IMPECCABLE'S PICK over assigned index 6). seed:c08ca3883ce97073
Signature interaction: focusing/hovering a line lifts it and dims the others; stations reveal labels. On load rails draw in once (stroke-dashoffset, ~700ms expo-out, staggered). Project detail: vertical strip map as table of contents, each section a station, current one lit while scrolling. Reduced motion: everything drawn static.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance
