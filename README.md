<div align="center">

# Muhammad Bintang Nugraha

**A config-driven, static-first personal portfolio and technical publishing engine built with Astro, React Islands, TypeScript, Tailwind CSS, and MDX.**

[![Live Site](https://img.shields.io/badge/Live_Site-bintangnugraha.my.id-09090b?style=flat-square&logo=vercel&logoColor=white)](https://bintangnugraha.my.id)
[![Astro](https://img.shields.io/badge/Astro-Static--First-BC52EE?style=flat-square&logo=astro&logoColor=white)](https://astro.build)
[![React](https://img.shields.io/badge/React-Islands-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-Strict-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-Design_Tokens-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![License: MIT](https://img.shields.io/badge/License-MIT-10B981?style=flat-square)](LICENSE)

[Live Portfolio](https://bintangnugraha.my.id) · [Technical Blog](https://bintangnugraha.my.id/blog) · [Architecture](#system-architecture) · [Quick Start](#getting-started) · [Configuration](#configuration-reference) · [Report Issue](https://github.com/bintangnugrahaa/portfolio/issues)

<br />

<a href="https://bintangnugraha.my.id">
  <img src="./public/muhammad-bintang-nugraha-preview.png" alt="Muhammad Bintang Nugraha Portfolio Preview" width="100%" />
</a>

</div>

---

## Executive Summary

This repository powers **[bintangnugraha.my.id](https://bintangnugraha.my.id)**—the production portfolio and technical blog of **Muhammad Bintang Nugraha** (Informatics Engineering graduate & Full-Stack Web Developer)—architected as a reusable, configuration-driven web platform.

Rather than scattering personal data, design tokens, and layout logic across dozens of components, the system enforces strict **separation of data, presentation, and content**:

- **Zero-Component-Edit Customization** — All career history, projects, skills, credentials, and section ordering live in a single typed module ([`src/data/resume.tsx`](src/data/resume.tsx)).
- **Centralized Design & SEO Control** — Domain metadata, Open Graph defaults, typography scaling, and OKLCH light/dark palettes are governed by [`src/data/config.ts`](src/data/config.ts).
- **Content-Collection Publishing Engine** — Type-safe MDX articles in [`src/content/blog/`](src/content/blog) compile through a custom Remark/Rehype/Shiki pipeline with Schema.org structured data and automated XML sitemap generation.

---

## Core Engineering Capabilities

| Capability | Implementation | Source |
| :--- | :--- | :--- |
| **Static-First Islands** | Static HTML generation (`output: 'static'`) with selective React island hydration (`client:load`, `client:only="react"`) | [`astro.config.mjs`](astro.config.mjs), [`src/pages/index.astro`](src/pages/index.astro) |
| **Dynamic Section Orchestration** | Declarative `enabled` flags and numeric `order` sorting render homepage sections without modifying layout JSX | [`src/data/resume.tsx`](src/data/resume.tsx), [`src/components/HomePage.tsx`](src/components/HomePage.tsx) |
| **OKLCH Tokens & Zero-FOUC Theme** | Pre-paint inline script resolves `localStorage` & `prefers-color-scheme`; runtime toggle via `next-themes` | [`src/layouts/Layout.astro`](src/layouts/Layout.astro), [`src/components/NavbarIsland.tsx`](src/components/NavbarIsland.tsx) |
| **Type-Safe MDX Blog Pipeline** | Astro Glob Content Collection validated with Zod, `remark-gfm`, custom `remarkCodeMeta`, and Shiki dual themes | [`src/content.config.ts`](src/content.config.ts), [`src/lib/remark-code-meta.ts`](src/lib/remark-code-meta.ts) |
| **Custom MDX Primitives** | Interactive `CodeBlock` with title headers & clipboard copy, `MediaContainer`, styled tables, and prose overrides | [`src/mdx-components.tsx`](src/mdx-components.tsx), [`src/components/mdx/code-block.tsx`](src/components/mdx/code-block.tsx) |
| **URL-Synced Pagination** | Client-side blog pagination synced with `window.history.pushState` and `popstate` listeners | [`src/components/BlogList.tsx`](src/components/BlogList.tsx), [`src/lib/pagination.ts`](src/lib/pagination.ts) |
| **SEO & Structured Data** | Canonical URLs, Open Graph, Twitter Cards, `BlogPosting` JSON-LD, and `@astrojs/sitemap` | [`src/layouts/Layout.astro`](src/layouts/Layout.astro), [`src/pages/blog/[slug].astro`](src/pages/blog/[slug].astro) |
| **Security Response Headers** | Middleware enforcing `X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, and `Permissions-Policy` | [`src/middleware.ts`](src/middleware.ts) |
| **Hardware-Aware Motion & Canvas** | Spring-physics `Dock`, `BlurFade` animations, and DPR-scaled `FlickeringGrid` gated by `IntersectionObserver` | [`src/components/magicui/`](src/components/magicui) |

---

## System Architecture

The platform compiles strongly typed configuration files and MDX content collections into static, SEO-optimized HTML documents hydrated by lightweight interactive React islands.

```mermaid
flowchart LR
    subgraph Data["1. Configuration & Content Layer"]
        R["src/data/resume.tsx - DATA & Section Order"]
        C["src/data/config.ts - SEO, OKLCH Theme & Scale"]
        M["src/content/blog/*.mdx - Technical Articles"]
    end

    subgraph Build["2. Astro Build & MDX Pipeline"]
        Z["src/content.config.ts - Glob Loader + Zod Schema"]
        P["Remark / Rehype - remark-gfm, remarkCodeMeta, Shiki"]
        A["astro.config.mjs - Static Output, Sitemap & Tailwind"]
    end

    subgraph Runtime["3. Pages, Shell & Islands"]
        MW["src/middleware.ts - Security Headers"]
        L["src/layouts/Layout.astro - CSS Vars, SEO & Zero-FOUC"]
        HP["src/pages/index.astro - HomePage React Island"]
        BL["src/pages/blog/index.astro - BlogList & Pagination"]
        BP["src/pages/blog/[slug].astro - MDX Content & JSON-LD"]
    end

    subgraph Output["4. Production Artifacts"]
        D["dist/ - Static HTML, Assets & sitemap-index.xml"]
    end

    M --> Z --> P --> A
    R --> L
    C --> L
    C --> A
    A --> L
    MW --> L
    L --> HP --> D
    L --> BL --> D
    L --> BP --> D
```

---

## Featured Production Systems

The portfolio showcases four production web applications built with **PHP**, **Laravel**, **MySQL**, **JavaScript**, and **Tailwind CSS** (configured in [`src/data/resume.tsx`](src/data/resume.tsx)):

| System | Domain Focus | Key Engineering Highlights | Live Endpoint |
| :--- | :--- | :--- | :--- |
| **School Tuition (SPP) & Billing** | EdTech FinOps | Real-time financial dashboards, customizable invoice categories, arrears tracking, integrated cashier POS, and automated revenue recapitulation | [spp.bintangnugraha.my.id](https://spp.bintangnugraha.my.id) |
| **School Attendance** | Campus Operations | White-label multi-modal scanning (USB RFID, QR Code, manual), rate-limited WhatsApp Gateway parent notifications, and discipline/tardiness analytics | [absensi.bintangnugraha.my.id](https://absensi.bintangnugraha.my.id) |
| **Computer-Based Test & Exam** | Assessment Engine | Dynamic exam scheduling, question bank management, token-based student access, live proctor monitoring, objective auto-scoring, and essay grading workflows | [cbt.bintangnugraha.my.id](http://cbt.bintangnugraha.my.id) |
| **Adaptive Learning & Exam Simulation** | Test Prep (UTBK-SNBT / Olympiad) | Difficulty-adjusted adaptive practice sessions, real-time timed tryout simulations, and automated topic mastery analytics | [bimbel.bintangnugraha.my.id](https://bimbel.bintangnugraha.my.id) |

### Engineering Track Record & Credentials

- **Academic & Instructional Leadership** — Bachelor of Informatics Engineering at **Universitas Pancasila** (2022–2026) and **Laboratory Assistant** across Databases (MySQL), Algorithms & Data Structures (C++), and Web Design (HTML5/CSS/JS).
- **Production Web Operations** — **Website Developer & Administrator** at **Maritim Muda Nusantara**, driving ~30% mobile traffic growth, >99% uptime across 20+ national events, and cutting page load times from ~5s to under 3s.
- **Industry Recognition & Certifications** — **Best Team** in the **Bangkit Company Track Capstone Project** (with PT Amati Karya Indonesia; Bangkit Academy led by Google, GoTo, and Traveloka) and **BNSP System Analyst Certification**.

---

## Technology Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework & Language** | [Astro](https://astro.build), [React](https://react.dev), [TypeScript](https://www.typescriptlang.org) (`astro/tsconfigs/strict`) |
| **Styling & Design System** | [Tailwind CSS](https://tailwindcss.com), `@tailwindcss/typography`, `tw-animate-css`, [shadcn/ui](https://ui.shadcn.com) (`radix-luma` style), [Radix UI](https://www.radix-ui.com), OKLCH CSS variables |
| **Typography & Icons** | [Fontsource Variable](https://fontsource.org) (`Outfit Variable`, `Geist Mono Variable`), [Lucide React](https://lucide.dev), Radix Icons, Custom SVG Brand Icons |
| **Content & Syntax Highlighting** | `@astrojs/mdx`, `remark-gfm`, custom `remarkCodeMeta`, `rehype-pretty-code` ([Shiki](https://shiki.style) `github-light` / `github-dark`), `react-markdown` |
| **Motion & Interactive UI** | [Motion](https://motion.dev), `next-themes`, Magic UI (`BlurFade`, `BlurFadeText`, `Dock`, `FlickeringGrid`) |
| **SEO & Tooling** | `@astrojs/sitemap`, `@astrojs/check`, [pnpm](https://pnpm.io), Schema.org JSON-LD |

---

## Project Structure

```text
.
├── astro.config.mjs                 # Astro static build, Vite/Tailwind, MDX & sitemap config
├── components.json                  # shadcn/ui registry, aliases & styling configuration
├── tsconfig.json                    # Strict TypeScript compiler options & @/* path alias
├── package.json                     # Package metadata, scripts & engine constraints
├── pnpm-workspace.yaml              # pnpm workspace build configuration
├── LICENSE                          # MIT License
├── public/                          # Static assets (avatars, OG image, project previews, favicon)
└── src/
    ├── content.config.ts            # Astro Content Collections glob loader & Zod blog schema
    ├── mdx-components.tsx           # Custom MDX element overrides (CodeBlock, MediaContainer, tables)
    ├── middleware.ts                # HTTP security response headers middleware
    ├── components/
    │   ├── BlogList.tsx             # Paginated blog index with URL history sync
    │   ├── HomePage.tsx             # Config-driven homepage orchestrating ordered sections
    │   ├── NavbarIsland.tsx         # ThemeProvider + TooltipProvider + Dock navbar island
    │   ├── navbar.tsx               # Floating bottom Dock navigation & social bar
    │   ├── mode-toggle.tsx          # Light/dark theme switcher
    │   ├── project-card.tsx         # Interactive project showcase card
    │   ├── theme-provider.tsx       # next-themes wrapper
    │   ├── timeline.tsx             # Vertical/horizontal timeline primitives
    │   ├── icons.tsx                # Core brand & UI icon definitions
    │   ├── magicui/                 # BlurFade, BlurFadeText, Dock, FlickeringGrid
    │   ├── mdx/                     # CodeBlock (clipboard & title bar) & MediaContainer
    │   ├── section/                 # WorkSection, ProjectsSection, HackathonsSection, ContactSection
    │   └── ui/                      # shadcn/ui primitives & 39 tech stack SVG icons (ui/svgs/)
    ├── content/blog/                # MDX technical articles
    ├── data/
    │   ├── config.ts                # Site URL, SEO, typography scale, blog & OKLCH theme config
    │   └── resume.tsx               # Typed portfolio data, sections config, projects & credentials
    ├── layouts/
    │   └── Layout.astro             # HTML document shell, FOUC guard, CSS vars & meta tags
    ├── lib/
    │   ├── pagination.ts            # Pagination helpers & bounds normalization
    │   ├── remark-code-meta.ts      # Remark plugin extracting code fence title="..." metadata
    │   └── utils.ts                 # Class merging (cn) & relative date formatter (formatDate)
    ├── pages/
    │   ├── index.astro              # Prerendered portfolio entry route (/)
    │   ├── 404.astro                # Custom static 404 error page
    │   └── blog/
    │       ├── index.astro          # Blog index route (/blog)
    │       └── [slug].astro         # Prerendered article route (/blog/[slug]) with JSON-LD
    └── styles/
        └── global.css               # Tailwind v4 theme mapping, Fontsource imports & prose rules
```

---

## Getting Started

### Prerequisites

- **Node.js** `>= 22.12.0`
- **pnpm** (recommended package manager)

### Local Development

```bash
# 1. Clone the repository
git clone https://github.com/bintangnugrahaa/bintangnugraha.my.id.git
cd bintangnugraha.my.id

# 2. Install dependencies
pnpm install

# 3. Start the local development server (http://localhost:4321)
pnpm dev
```

### Available Commands

| Command | Description |
| :--- | :--- |
| `pnpm dev` | Starts the Astro development server with hot module replacement at `http://localhost:4321` |
| `pnpm build` | Compiles pages, React islands, MDX content, and XML sitemap into the static `dist/` directory |
| `pnpm preview` | Serves the production `dist/` build locally for pre-deployment verification |
| `pnpm astro` | Runs the Astro CLI directly (e.g., `pnpm astro check` for diagnostics) |

> [!NOTE]
> Make sure your `package.json` dependencies stay synchronized with the integrations imported in [`astro.config.mjs`](astro.config.mjs) (`@tailwindcss/vite`, `@astrojs/mdx`, `@astrojs/react`, `@astrojs/sitemap`, `remark-gfm`, `rehype-pretty-code`, `motion`, `@radix-ui/*`, and Fontsource variable packages) before running a fresh install or production build.

---

## Configuration Reference

### 1. Portfolio & Resume Data — [`src/data/resume.tsx`](src/data/resume.tsx)

The `DATA` object drives every section on the homepage and navbar. You can toggle visibility (`enabled`) and reorder sections (`order`) declaratively without editing [`src/components/HomePage.tsx`](src/components/HomePage.tsx):

```ts
export const DATA = {
  name: "Your Name",
  initials: "YN",
  url: "https://yoursite.com",
  location: "City, Country",
  description: "Concise role & value proposition for hero and meta tags.",
  summary: "Markdown-enabled bio rendered in the About section.",
  avatarUrl: "/picofme.webp",
  ogImage: "/og_image.webp",
  sections: {
    about:      { order: 1, enabled: true, heading: "About" },
    work:       { order: 2, enabled: true, heading: "Work Experience", presentLabel: "Present" },
    education:  { order: 3, enabled: true, heading: "Education" },
    skills:     { order: 4, enabled: true, heading: "Skills" },
    projects:   { order: 5, enabled: true, label: "My Projects", heading: "...", text: "..." },
    hackathons: { order: 6, enabled: true, label: "Achievements & Certifications", heading: "...", text: "..." },
    contact:    { order: 7, enabled: true, label: "Contact", heading: "Get in Touch", text: "..." },
  },
  // skills, navbar, contact, work, education, projects, hackathons...
} as const;
```

### 2. Site, SEO, Typography & Theme Tokens — [`src/data/config.ts`](src/data/config.ts)

[`src/layouts/Layout.astro`](src/layouts/Layout.astro) reads `CONFIG` at build time to emit `<title>` templates, Open Graph/Twitter tags, root `font-size` scaling (`typography.baseFontSize`), and `:root` / `.dark` CSS custom properties in **OKLCH** color space.

```ts
export const CONFIG = {
  site: { url: "https://bintangnugraha.my.id", locale: "en_US", twitterHandle: "" },
  seo: { titleTemplate: "%s | %n", twitterCard: "summary_large_image", robots: "index, follow" },
  typography: { baseFontSize: 115 }, // Percentage relative to 16px browser default
  blog: { postsPerPage: 10 },
  theme: {
    radius: "0.625rem",
    light: { background: "oklch(1 0 0)", foreground: "oklch(0.145 0 0)", /* ... */ },
    dark:  { background: "oklch(0.18 0 0)", foreground: "oklch(0.985 0 0)", /* ... */ },
  },
} as const;
```

> [!TIP]
> You can drop in any theme from [ui.shadcn.com/themes](https://ui.shadcn.com/themes) or [tweakcn.com](https://tweakcn.com) by converting kebab-case CSS variable names into camelCase keys inside `CONFIG.theme.light` and `CONFIG.theme.dark`.

### 3. Variable Fonts — [`src/styles/global.css`](src/styles/global.css)

Typography uses Fontsource variable packages (`Outfit Variable` for UI/prose and `Geist Mono Variable` for code blocks). To switch fonts:

1. Install variable sans and mono packages: `pnpm add @fontsource-variable/<sans-font> @fontsource-variable/<mono-font>`.
2. Update the `@import` statements and `--font-sans` / `--font-mono` tokens inside `@theme inline` in [`src/styles/global.css`](src/styles/global.css).

### 4. Technical Blog Authoring — [`src/content/blog/`](src/content/blog)

Add `.mdx` files to `src/content/blog/`. Frontmatter is validated against the Zod schema in [`src/content.config.ts`](src/content.config.ts):

````mdx
---
title: "Article Title"
publishedAt: "2026-05-01"
updatedAt: "2026-05-01"       # Optional
author: "Muhammad Bintang Nugraha" # Optional
summary: "Concise summary for SEO meta descriptions and JSON-LD."
image: "/og_image.webp"         # Optional Open Graph cover URL or path
---

Fenced code blocks support title headers via `remarkCodeMeta`:

```ts title="src/example.ts"
export const status = "ready";
```

<MediaContainer src="/spp.webp" alt="Preview" type="image" />
````

---

## Security, SEO & Performance Posture

- **HTTP Hardening ([`src/middleware.ts`](src/middleware.ts))** — Attaches `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and `Permissions-Policy: camera=(), microphone=(), geolocation=()` on server/middleware-handled responses.
- **Zero-FOUC Theme Resolution ([`src/layouts/Layout.astro`](src/layouts/Layout.astro))** — Evaluates stored preference (`localStorage`) and `prefers-color-scheme` synchronously in `<head>` before initial paint.
- **Canvas Efficiency ([`src/components/magicui/flickering-grid.tsx`](src/components/magicui/flickering-grid.tsx))** — Uses `IntersectionObserver` to pause `requestAnimationFrame` when off-screen, `ResizeObserver` for responsive sizing, and `devicePixelRatio` scaling for sharp rendering.
- **Rich Search Engine Metadata** — Generates canonical URLs, Open Graph metadata, Twitter Cards, `googlebot` large-preview directives, `sitemap-index.xml` via `@astrojs/sitemap`, and `BlogPosting` JSON-LD on every article page.

---

## Deployment

The project targets static generation (`output: 'static'` in [`astro.config.mjs`](astro.config.mjs)):

```bash
pnpm build
```

Deploy the generated `dist/` directory to any edge or static hosting provider, including **Vercel**, **Netlify**, **Cloudflare Pages**, **GitHub Pages**, or NGINX/Apache. To enable server-side rendering (SSR) or edge middleware execution on hosted platforms, configure an official [Astro Adapter](https://docs.astro.build/en/guides/deploy/) in [`astro.config.mjs`](astro.config.mjs).

---

## Contributing & Acknowledgments

Contributions, bug reports, and feature suggestions are welcome via [GitHub Issues](https://github.com/bintangnugrahaa/portfolio/issues) and Pull Requests:

1. Fork the repository and create a feature branch (`git checkout -b feat/your-change`).
2. Keep data changes in `src/data/` and UI primitives modular inside `src/components/`.
3. Verify formatting and Astro type checks before opening a Pull Request.

### Credits

- Inspired by [dillionverma/portfolio](https://github.com/dillionverma/portfolio)
- Powered by [Astro](https://astro.build), [React](https://react.dev), [Tailwind CSS](https://tailwindcss.com), [shadcn/ui](https://ui.shadcn.com), [Magic UI](https://magicui.design), and [Fontsource](https://fontsource.org)

---

## Maintainer & License

**Muhammad Bintang Nugraha** — Full-Stack Web Developer · Bogor, West Java, Indonesia

- Website: [bintangnugraha.my.id](https://bintangnugraha.my.id)
- GitHub: [@bintangnugrahaa](https://github.com/bintangnugrahaa)
- LinkedIn: [in/bintangnugraha](https://www.linkedin.com/in/bintangnugraha)
- Email: [muhammadbintangnugraha18@gmail.com](mailto:muhammadbintangnugraha18@gmail.com)

Licensed under the [MIT License](LICENSE).
