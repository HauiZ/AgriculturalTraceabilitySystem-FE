---
trigger: model_decision
description: Use when organizing frontend files, adding routes, or integrating APIs.
---

# Project Structure and API Integration

| Area                      | Usual home                         |
| ------------------------- | ---------------------------------- |
| Entry point and providers | `src/main.tsx`, `src/AppShell.tsx` |
| Routes                    | `src/router/`                      |
| Routed screens            | `src/pages/<Page>/index.tsx`       |
| Shared page shells        | `src/layouts/`                     |
| Business modules          | `src/features/<domain>/`           |
| Shared API infrastructure | `src/lib/api/`                     |
| Theme and localization    | `src/theme/`, `src/i18n/`          |

- Keep page-specific components near the page and business behavior near its feature. Introduce a shared module when reuse justifies it. Keep lower-level modules independent of page and route code.
- Follow nearby naming conventions. The current defaults are PascalCase for component names, kebab-case for route paths and domain folders, and `@/` for imports across areas of `src`.
- When API integration starts, put common HTTP setup under `src/lib/api/` and keep endpoint calls and request/response types near the feature. Match backend pagination, nullable fields, and error codes. Treat all `VITE_*` values as public configuration.
- Use TanStack Query for server data and React state for local UI state. Include relevant filters and context in query keys. Refresh affected data after mutations and clear private data when the session changes.
