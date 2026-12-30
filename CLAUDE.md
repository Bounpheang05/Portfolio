# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev       # Vite dev server with HMR → http://localhost:3005 (strictPort: fails if 3005 is taken)
npm run build     # tsc -b (typecheck all tsconfig projects) then vite build → dist/
npm run lint      # ESLint over **/*.{ts,tsx}
npm run preview   # serve the production build → http://localhost:4173
GITHUB_PAGES=true npm run build   # reproduce the GitHub Pages build (assets under /Portfolio/)
```

There is **no test runner** configured. `npm run build` is the gate: it runs `tsc -b` first, so a type error fails the build. Run `npx tsc -b` alone for a fast typecheck without bundling.

## Stack

- **React 19** + **React Router 7** (`createBrowserRouter`), **Vite 8**, **TypeScript** (strict, `verbatimModuleSyntax` — use `import type` for type-only imports or the build fails).
- **Tailwind CSS v4** via the `@tailwindcss/vite` plugin. There is **no `tailwind.config.js`** — all design tokens live in `@theme` inside `src/index.css`. Adding `--color-foo` there generates `bg-foo`, `text-foo`, `border-foo` utilities automatically; a class like `bg-app-bg` only works if `--color-app-bg` is defined.
- Tailwind v4 canonical class names: `bg-linear-to-r` (not `bg-gradient-to-r`), `py-(--space-section)` for CSS-var values, and named scale utilities (`text-display`, `w-70`) over arbitrary `[...]` values — the editor flags the non-canonical forms.
- Icons: **react-icons** (`Fa*`, `Hi*`, `Si*`). Decorative icons need `aria-hidden="true"`.

## Architecture

Single-page app. `main.tsx` → `RouterProvider` → one route: `RootLayout` (skip link, `Navbar`, `<main>`, `Footer`) wrapping `Home`, which stacks seven section components in order: **Hero → Experience → Project (`#projects`) → Skills → Services → About → Contact**. `App.tsx` is an unused stub — `main.tsx` mounts the router directly.

### Language + theme

- **i18n (Lao default, English)**: all UI copy lives in `src/i18n/strings.ts` (`lo` is typed against `en`, so a missing key fails the build). Components read it via `useLanguage()` from `src/i18n/context.ts` → `{ lang, setLang, t }`; `LanguageProvider` (wrapped in `main.tsx`) persists the choice in `localStorage["lang"]` and syncs `<html lang>` + `document.title`. Per-item data copy (project `title`/`problem`/`did`, skill group `title`) is `Localized` (`{ lo, en }`) and is read as `field[lang]`. Contact form errors are stored as keys (`ContactErrorKey`), not strings, so they re-translate live. Never hardcode visible English in a component.
- **Theme**: `<html data-theme="light|dark">`. An inline script in `index.html` sets it (plus `lang`) before first paint from `localStorage` or the OS preference; `useTheme()` (`src/theme/useTheme.ts`) toggles it and saves only explicit choices. Dark tokens live under `:root[data-theme="dark"]` in `index.css` — components never use `dark:` variants.
- Lao line breaking: Chrome's Lao dictionary splits loanwords mid-word and ignores `word-break: keep-all`. Render translated prose through `<Phrases text={...} />` (`src/i18n/Phrases.tsx`), which in Lao keeps each space-separated phrase unbroken. `Section`'s `lead` already does this (so `lead` must be a `string`). Two safety valves keep it from overflowing narrow screens — phrases over `MAX_UNBROKEN` (22) chars and viewports under 360px fall back to the browser's own Lao breaking. Fix an overflow by adding a space to the Lao copy, not by removing those limits.
- Lao script needs taller lines: headings use `leading-heading` / `tracking-heading`, which `html:lang(lo)` loosens. Use those on any new heading.

### Design system is CSS-first

`src/index.css` is the source of truth. Minimal "paper + indigo ink" direction: the `@theme` block defines the light tokens (root font-size is 17px mobile / 18px ≥sm, so all rem sizes scale) (`bg`, `surface`, `fg`, `muted`, `line`, `line-strong`, `accent`, `accent-strong`, `on-accent`, `success`, `danger`), the type scale (`--text-display` for the Lao greeting, `--text-lead`, `--text-h3`), `--space-section`, and two self-hosted variable fonts (`--font-sans` "Schibsted Grotesk Variable", `--font-lao` "Noto Sans Lao Variable" — `@fontsource-variable/*` imported in `main.tsx`; no Google Fonts). `@layer base` redefines the same color vars under `:root[data-theme="dark"]`. `@layer utilities` defines `.link` (quiet underline text link), `.skip-link`, and **`.reveal` / `.reveal-stagger`**.

Motion (all neutralized by the `prefers-reduced-motion` block; don't add scroll reveals to sections):

- Hero load sequence (`.reveal-stagger`) and the hero portrait's orbit/ring/glow (`.portrait-*`).
- `layout/TechBackground.tsx`: a drifting grid — `.tech-grid` holds the still mask, `.tech-grid-lines` moves via `transform` only. Never animate `background-position` there; it repaints the whole screen every frame (measured 81 → 120 fps when fixed).
- Same component: a fixed canvas node network (DPR capped at 1.5, ~30fps on phones) tinted from `--color-accent`. It re-reads the color on `data-theme` change, pauses in hidden tabs, and draws one still frame under reduced motion.

### UI primitives (`src/components/ui/`)

Hand-rolled, no component library. Compose these instead of repeating utility soup:

- **`Section`** — the section wrapper (all sections except Hero). Takes `id`, `title` (short name, rendered as the `h2` in a left column that is sticky on `lg`) and optional `lead` (large opening statement), plus a top hairline and vertical rhythm.
- **`Button`** — polymorphic (`as="a"` for links), `variant` (`primary`/`outline`/`ghost`) × `size`.
- **`Field` / `FieldLabel` / `FieldError` / `Input` / `Textarea`** — shadcn-style form composition (label associated via `htmlFor`/`id`, error linked with `aria-describedby` + `role="alert"`). `Input`/`Textarea` take an `invalid` prop for error styling.
- **`Container`** (`max-w-5xl`), **`Reveal`** (standalone reveal wrapper; `stagger` prop for child cascade).
- `src/lib/cn.ts` — `cn()` class joiner (filter + join, no dependency).

### Hooks (`src/hooks/`)

- **`useReveal`** — powers `Reveal` (used by Hero). Returns `{ ref, visible }`. Checks if the element is already on screen at mount, else uses an `IntersectionObserver` (fires slightly before full view), plus a 2.5s safety timeout so content is never left hidden. Respects `prefers-reduced-motion` (starts visible, no observer). When adding reveal to new content, go through `Reveal` — do not hand-roll another copy.
- **`useActiveSection`** — observes section ids, returns the one in view; `Navbar` uses it to highlight the current link. Nav hrefs (`#experience`, `#projects`, `#skills`, `#services`, `#about`, `#contact`; `#hero` is observed too; links collapse into a menu below `lg`, since six Lao labels do not fit at 768px) must match the section `id`s.

### Data

`src/data/*.ts` export typed arrays (`projects`, `skillGroups`) with interfaces in `src/types/`. `src/data/profile.ts` holds the contact details (email, WhatsApp, GitHub) and three **hidden-until-filled** settings: `CV_FILE`, `LINKEDIN_URL`, `TESTIMONIAL`. Each renders only when non-null; never fill them with made-up content. Services copy lives in `strings.ts` (`services.items`); each item's `id` must have an entry in the `ICONS` map in `sections/Services.tsx` (unknown ids fall back to a globe icon). Projects are private company work: no demo or source links, a "Private company project" label instead. A project's optional `image` is a path inside `public/` (demo data only); without it the card shows a quiet icon frame, never a broken image.

## Deployment

- **GitHub Pages** (`.github/workflows/deploy-pages.yml`): every push to `main` builds with `GITHUB_PAGES=true` and publishes to https://bounpheang05.github.io/Portfolio/. That env var sets Vite `base` to `/Portfolio/` (`vite.config.ts`), and the router's `basename` follows `import.meta.env.BASE_URL`. Reference public assets through imports or `import.meta.env.BASE_URL` — a hardcoded `/foo.png` breaks on Pages.
- Without `GITHUB_PAGES`, the base is `/` (local dev, Vercel).

## Conventions

- Section components are default exports named after the file; `Project.tsx` renders the section with `id="projects"`.
- Semantic color/spacing tokens only — never raw hex in components (it belongs in `@theme`).
- The contact form has no backend: it validates client-side (on blur + on submit, focus-first-error), then sends via `mailto:`, opens WhatsApp (`wa.me` with the text prefilled), or copies the message. It never clears the fields, so a visitor without a mail app loses nothing.
- Link previews: `public/og-image.png` (1200×630) is referenced by its absolute Pages URL in `index.html`.
