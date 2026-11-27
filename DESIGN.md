---
name: Miranda · Portfolio
description: A studio's work drawn as a transit network in the Wyman Metro CDMX sign language.
colors:
  night-ground: "#101522"
  night-panel: "#181f30"
  night-inset: "#20293b"
  signage-ivory: "#f5f2e8"
  platform-mist: "#b9c2d3"
  rail-slate: "#637087"
  house-amber: "#ffc482"
  day-ground: "#ffffff"
  day-panel: "#f4f3ef"
  day-inset: "#ebe9e2"
  day-ink: "#1b2230"
  day-muted: "#4e5869"
  day-rail: "#717887"
  house-amber-day: "#794400"
  line-rosa: "#ff589a"
  line-rosa-day: "#a8205b"
  line-naranja: "#ff913f"
  line-naranja-day: "#984300"
  line-verde: "#68de91"
  line-verde-day: "#216a3d"
  line-amarillo: "#f9cd55"
  line-amarillo-day: "#785500"
  line-obra: "#a7afbf"
  line-obra-day: "#555e6e"
typography:
  display:
    fontFamily: "Unbounded, sans-serif"
    fontSize: "clamp(2rem, 5.35vw, 6rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Unbounded, sans-serif"
    fontSize: "clamp(1.55rem, 3.25vw, 3rem)"
    fontWeight: 640
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Unbounded, sans-serif"
    fontSize: "clamp(1.1rem, 2vw, 1.65rem)"
    fontWeight: 650
    lineHeight: 1.1
    letterSpacing: "-0.035em"
  tagline:
    fontFamily: "Figtree, sans-serif"
    fontSize: "clamp(1.12rem, 2.15vw, 1.65rem)"
    fontWeight: 650
  body:
    fontFamily: "Figtree, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Figtree, sans-serif"
    fontSize: "0.85rem"
    fontWeight: 650
  data:
    fontFamily: "JetBrains Mono, monospace"
    fontSize: "0.86rem"
    fontWeight: 400
rounded:
  tag: "0.35rem"
  station: "0.5rem"
  plaque: "1rem"
  pill: "999px"
spacing:
  gutter: "clamp(1rem, 4vw, 4.5rem)"
  container: "82rem"
  section: "clamp(2.5rem, 6vw, 6rem)"
  header: "4.25rem"
  target: "44px"
components:
  button-control:
    textColor: "{colors.signage-ivory}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
    height: "44px"
  button-control-hover:
    backgroundColor: "{colors.night-inset}"
  button-primary:
    backgroundColor: "{colors.house-amber}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.pill}"
    padding: "0.5rem 1rem"
    height: "44px"
  station-plaque:
    backgroundColor: "{colors.line-rosa}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.station}"
    size: "2.15rem"
  line-plaque:
    backgroundColor: "{colors.line-rosa}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.plaque}"
    padding: "0.5rem 1rem"
  work-terminal:
    backgroundColor: "{colors.night-panel}"
    rounded: "{rounded.plaque}"
  tech-tag:
    textColor: "{colors.platform-mist}"
    rounded: "{rounded.tag}"
    padding: "0.2rem 0.5rem"
  contact-terminal:
    backgroundColor: "{colors.house-amber}"
    textColor: "{colors.night-ground}"
    rounded: "{rounded.plaque}"
    padding: "clamp(1rem, 4vw, 3rem)"
---

# Design System: Miranda · Portfolio

## Overview

**Creative North Star: "The Night Platform Map"**

Every product is a line on a transit network drawn in Lance Wyman's Metro CDMX sign language. A line owns one saturated colour across its rail, its station plaques, its name plaque and its case-study header; its features are stations, each with one pictogram; planned work is a dashed line under construction. The default theme is a night platform: tinted blue-black ground, ivory signage type, colour carried only by the lines. The daylight theme is the same signage on a white ground with every line darkened to pass AA.

Density is medium and wayfinding-first. Pages are read like a map: rails lead the eye, plaques announce, stations enumerate. Depth is flat; hierarchy comes from rail thickness, colour ownership and type scale, never from shadow.

**Key Characteristics:**
- One colour per line, owning rail, plaques and accents for that project everywhere it appears.
- Thick round-capped rails (5, 8 and 12px) as the primary structural device, including on the case-study index.
- Rounded-square station plaques with a single Lucide pictogram, line-coloured with ground-coloured ink.
- Pill termini and pill controls; 1rem rounded plaques for line heads and panels.
- Wide geometric display face for headings and line names, humane sans for reading, mono only for data.
- Dashed strokes mean "planned / under construction" and nothing else.

## Colors

A tinted night ground with ivory type, where saturated colour belongs to the lines and to the house amber.

### Primary
- **House Amber** (night `house-amber`, day `house-amber-day`): the studio's own line. Primary action fill, selection, caret, brand dot, nav current station, the Tech Stack rails and the contact terminal. Also the fallback `--line` wherever no project line is in scope.

### Line colours (per project, from `src/data/projects.ts`)
- **Rosa Mexicano** (`line-rosa` / `line-rosa-day`): DecisionOS.
- **Naranja** (`line-naranja` / `line-naranja-day`): restaurantOS.
- **Verde** (`line-verde` / `line-verde-day`): FitTrack.
- **Amarillo** (`line-amarillo` / `line-amarillo-day`): Mi Día.
- **Obra Grey** (`line-obra` / `line-obra-day`): every Lab concept; always paired with a dashed stroke.

Each project sets `--line-night` and `--line-day`; `.network-line`, `.work-card` and `.case` resolve `--line` from those per theme. Text on a line fill uses `--line-ink` (night ground in dark, white in light).

### Neutral
- **Night Ground** (`night-ground`) / **Day Ground** (`day-ground`): page background, header, case index on mobile.
- **Night Panel** (`night-panel`) / **Day Panel** (`day-panel`): terminals (product illustrations), mobile menu.
- **Night Inset** (`night-inset`) / **Day Inset** (`day-inset`): hover/pressed fill for controls, occupied or current rows inside illustrations.
- **Signage Ivory** (`signage-ivory`) / **Day Ink** (`day-ink`): all body and heading text.
- **Platform Mist** (`platform-mist`) / **Day Muted** (`day-muted`): secondary copy, captions, tech tags, footer.
- **Rail Slate** (`rail-slate`) / **Day Rail** (`day-rail`): 1px hairlines, control borders, inactive nav stations, Lab dashed rails.

### Named Rules
**The Line Owns Its Colour Rule.** A project's colour appears only on that project's rails, plaques, station icons and accent text; never on another project or as general decoration.

**The Daylight Darkening Rule.** Every line colour ships as a night/day pair; the day value is the night hue darkened until line text and line-ink-on-fill pass AA on white.

**The Tinted Night Rule.** The dark ground is blue-black (`night-ground`), never #000.

## Typography

**Display Font:** Unbounded (sans-serif fallback)
**Body Font:** Figtree (sans-serif fallback)
**Data Font:** JetBrains Mono (monospace fallback)

**Character:** Unbounded is wide and rounded like metro signage plates; Figtree keeps long copy humane and readable; mono is the timetable voice for figures only.

### Hierarchy
- **Display** (650, clamp(2rem, 5.35vw, 6rem), 1.1, -0.035em): the home headline only, max 22ch, balanced.
- **Headline** (640, clamp(1.55rem, 3.25vw, 3rem)): section titles. Case-study section titles step down to clamp(1.6rem, 2.4vw, 2rem).
- **Title** (650, clamp(1.1rem, 2vw, 1.65rem)): line names on plaques, card titles.
- **Tagline** (Figtree 650, clamp(1.12rem, 2.15vw, 1.65rem)): the one-line project promise under a line's stations.
- **Body** (Figtree 400, 1rem, 1.6): paragraphs, capped at 70ch.
- **Label** (Figtree 650, 0.85rem): station names, status pills, controls.
- **Data** (JetBrains Mono, 0.86rem): versions, counts, amounts, sets, result counts.

### Named Rules
**The Signage Face Rule.** Unbounded is for headings, line names and terminus labels; it never sets running text.

**The Mono Is Data Rule.** Mono appears only on numbers and machine values, never as a styling voice for labels or headings.

## Layout

A single centred shell, `min(100% - 2 × gutter, 82rem)`, with a fluid gutter (clamp(1rem, 4vw, 4.5rem)). Sections are separated by a 1px rail-slate top border and fluid vertical padding (clamp(2.5rem, 6vw, 6rem)). The sticky header is 4.25rem tall; anchors scroll with that offset.

The home hero sits headline, intro and actions over a full-width network map bounded by hairlines above and below. Featured work alternates: the first card puts stations and copy left with the terminal right (5fr/6fr, 12px rail); the second mirrors it at 92% width aligned right. More Projects runs 3fr/2fr, the second card staggered down, its rail turning a corner down into the terminal. The Lab is a two-column list of dashed-rail rows. Case studies use a sticky vertical strip-map index (minmax(12rem, 1fr)) beside 3fr content.

Responsive: below 900px the horizontal map swaps for a vertical one; below 850px the nav collapses into a toggled panel and the nav line turns vertical; below 700px every grid becomes one column and the case index becomes a horizontal scrolling strip with a bottom rail. All interactive targets are at least 44px.

## Elevation & Depth

Flat. There are no shadows anywhere. Depth is conveyed by tonal steps (ground → panel → inset), by line-coloured fills, and by rail thickness. The only motion of depth is the hovered or focused map line lifting 3px while the others dim to 35% opacity.

### Named Rules
**The Flat Platform Rule.** No box-shadow or drop-shadow. Separate surfaces with a tonal step or a hairline.

## Shapes

Round-capped rails and round station dots; rounded-square station plaques (0.5rem, 6px on the SVG map); 1rem plaques for line heads, terminals and the contact terminal (line head rounds only its top corners where it caps a terminal); full pills for controls, status badges and map termini; 0.35rem on tech tags. Dashed strokes (map 4/14, Lab 3px dashed, planned terminus 5/5, planned case header) are reserved for planned work and for the "Learning" level in the stack legend.

## Components

### Buttons
- **Shape:** full pill (999px), min 44px tall, 0.5rem × 1rem padding, Figtree 650.
- **Control (default):** transparent with a 1px rail-slate border; hover and `aria-pressed` fill with inset.
- **Primary:** house-amber fill and border with line-ink text. One per view (hero "Explore work").
- **Icon control:** 44px square pill for theme and menu toggles.
- **Focus:** 2px outline in the current `--line`, 4px offset, everywhere.

### Chips
- **Tech tags:** 1px rail-slate border, 0.35rem radius, muted text, 0.92rem.
- **Status pill:** 1px currentColor border, full pill, 0.85rem 700, sits on the line plaque.
- **Lab filters:** control pills; the pressed one takes an amber border and amber text.

### Cards / Containers
- **Work card:** a line (stations over a rail) plus a terminal. Rail thickness encodes rank: 12px first featured, 8px default, 5px secondary.
- **Terminal:** panel background, 1rem radius, clipped; headed by a line-coloured plaque carrying the project name and status.
- **Product illustration:** HTML/CSS mock with fictional data on panel, caption row stating it is an illustration; rows separated by hairlines; current/occupied states use inset and a line-coloured border.

### Navigation
- **Header:** sticky, ground background, bottom hairline. Brand is a hollow amber ring plus name in Unbounded 720.
- **Nav line:** links are stations on a 2px rail-slate rail; each has a hollow dot; the current section fills its dot amber, colours its label amber and underlines it.
- **Mobile:** menu toggle opens a panel below the header; the nav line turns vertical.

### Network Map (signature)
SVG lines, one per project, each a round-capped rail (12px for DecisionOS, 8px otherwise) with rounded-square pictogram stations and a pill terminus linking to the case study (name + status). Lab is one dashed grey rail with an outlined dashed terminus. Hover or keyboard focus lifts the line 3px and dims the rest to 0.35. On load, rails draw in once over 700ms with expo-out easing, staggered 90ms. A vertical variant replaces it below 900px.

### Case Index (signature)
Vertical strip map: 4px line-coloured rail, hollow station rings that fill for the current section, current label bold in foreground. On mobile it becomes a horizontal scrolling strip on a bottom rail. The case header ends in a 0.65rem line-coloured rule (dashed when planned).

## Do's and Don'ts

### Do:
- **Do** give every new project a night/day line colour pair in `projects.ts` and let `--line` resolve from it.
- **Do** draw structure with rails (5/8/12px, round caps) and stations before reaching for boxes.
- **Do** keep one pictogram per station plaque, line-coloured fill with `--line-ink` icon.
- **Do** keep every interactive target at 44px or more and every focus ring in the current line colour.
- **Do** render the static final state under reduced motion: no draw-in, no lift.

### Don't:
- **Don't** use dashed strokes for shipped work; dashed means planned or learning.
- **Don't** use shadows; the platform is flat.
- **Don't** use a project's line colour outside that project.
- **Don't** set the dark ground to pure black or use untinted greys.
- **Don't** set running text in Unbounded or labels in mono.
