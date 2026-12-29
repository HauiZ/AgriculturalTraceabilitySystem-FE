# Agricultural Traceability System FE

VTA is a responsive web frontend for agricultural operations and traceability. It uses React, TypeScript, Vite, and Ant Design. The initial project structure is based on `unlocked-cms`, with a VTA-specific home page and configuration.

## Local development

Use Node.js 20.19 or later in the 20.x series, or Node.js 22.12 or later, with npm.

```sh
npm ci
npm run dev
```

Vite prints the local URL when it starts.

```sh
npm run lint
npm run format:check
npm run build
```

## Project structure

- `src/AppShell.tsx` configures Ant Design, TanStack Query, and React Router.
- `src/router/` defines routes, and `src/pages/` contains page components.
- `src/layouts/` contains shared layouts. `src/features/` is for business features.
- `src/i18n/` contains locale state and translations for `vi` and `en`. Vietnamese is the default. The language selected in the header is stored in the browser.
- `src/lib/api/` contains shared data-query configuration.
- `src/theme/` contains the Ant Design theme.

## Contributor guidance

- [AGENTS.md](AGENTS.md) links to the development rules in `.agents/rules/`.
- `.agents/skills/` contains the UI/UX Pro Max and Web Design Guidelines skills shared by Codex and Antigravity.
