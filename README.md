# Barrie Freyre — Personal Portfolio

My personal portfolio of projects. It showcases the front-end applications I've built — mostly [Frontend Mentor](https://www.frontendmentor.io/profile/barriedirk) challenges solved with different stacks and approaches — with a bilingual (English / Spanish) interface, detailed project breakdowns and the code behind each one.

## Features

- **Bilingual EN / ES** — instant language switch with full translations for every section, project description and highlight.
- **Project showcase** — the home page features 6 selected projects and links to `#/projects`, the full archive of all 14 challenges. Each card opens a modal with a **Details** tab (overview, highlights, live demo and GitHub links) and an **Implementation** tab with a real, copyable code snippet.
- **Accessible by design** — semantic landmarks, skip-to-content link, keyboard-navigable tabs, native `<dialog>` modals (focus containment and restoration handled by the browser), ARIA tooltips and visible focus states.
- **Contact form** — client-side validation with inline errors and a real submission through [Web3Forms](https://web3forms.com/).
- **Design system page** — a small reference of the portfolio's own colors, typography and interactive elements.
- **Responsive** — layouts for mobile, tablet and desktop.

## Projects

| # | Project | Stack |
|---|---------|-------|
| 1 | Color Palette Generator | React, Vite, Storybook |
| 2 | Link-sharing app | React, Express, PostgreSQL, Nx |
| 3 | Kanban Task Management | Next.js, Strapi, Zustand |
| 4 | Audiophile E-commerce | Next.js, React, Tailwind CSS, Storybook |
| 5 | Foreign Exchange Currency Converter | Next.js, React, Zustand, Tailwind CSS |
| 6 | Galleria Slideshow Site | Astro, Tailwind CSS, TypeScript |
| 7 | Pomodoro App | Astro, Tailwind CSS, TypeScript |
| 8 | Space Tourism Website | Astro, Tailwind CSS |
| 9 | Tic Tac Toe Game | JavaScript, CSS, LocalStorage |
| 10 | Entertainment Web App | React, Redux, Tailwind CSS, React Router |
| 11 | Memory Game | Angular, NgRx, RxJS, SCSS |
| 12 | Loopstudios Landing Page | Sass, HTML5, JavaScript |
| 13 | Body Mass Index Calculator | JavaScript, CSS, HTML5 |
| 14 | News Homepage | HTML5, CSS Grid, Accessibility |

## Tech stack

- **Framework:** React 19 + TypeScript
- **Build tool:** Vite
- **Styling:** Tailwind CSS v4 + custom CSS tokens
- **Icons & motion:** Lucide React, Motion
- **Data:** typed TypeScript modules (`src/data/`) — one file for project data, one for translations

## Getting started

This project uses **pnpm** as its package manager.

**Prerequisites:**

- **Node.js** `^20.19.0 || >=22.12.0` (minimum required by Vite 8)
- **pnpm** — install it with `npm install -g pnpm` or via [Corepack](https://pnpm.io/installation)

```bash
# Install dependencies
pnpm install

# Start the dev server on http://localhost:3000
pnpm dev

# Type-check
pnpm lint

# Production build
pnpm build

# Preview the production build
pnpm preview
```

No environment variables are required to run the portfolio locally.

## Routes & deployment

- `#/` — home: hero, About, Experience, 6 featured challenges and contact.
- `#/projects` — full archive of all challenges.

Routing is hash-based, so it works on GitHub Pages project sites without server-side SPA rewrites. The production build uses `base: "/portfolio/"` (see `vite.config.ts`) to match `https://barriedirk.github.io/portfolio/`; public assets are resolved through `src/utils/assetUrl.ts` using that base. For local development (`pnpm dev`) the base is `/`.

## Project structure

```
src/
├── components/          # Sections and UI (hero, projects, modals, contact…)
├── data/
│   ├── projects.ts      # Project entries (EN source of truth)
│   └── translations.ts  # EN / ES copy and translated project list
├── hooks/               # Contact form logic
├── App.tsx
└── index.css
public/images/           # Project screenshots and portrait
```

### Adding a project

1. Add the screenshot to `public/images/`.
2. Append the entry to `PROJECTS_DATA` in `src/data/projects.ts`.
3. Append the translated entry at the same position in the `es.projects.list` array in `src/data/translations.ts` (same `id`, tags, URLs and snippet; translate title, summary and highlights).

## Author

**Barrie Freyre** — Front-End Developer

- GitHub: [@barriedirk](https://github.com/barriedirk)
- LinkedIn: [barriefreyre](https://www.linkedin.com/in/barriefreyre/)
- Frontend Mentor: [@barriedirk](https://www.frontendmentor.io/profile/barriedirk)

---

Built as a personal portfolio to share the projects I've built and what I learned along the way.
