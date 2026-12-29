---
trigger: model_decision
description: Use for VTA frontend stack, development commands, and general implementation conventions.
---

# Frontend Overview

VTA manages agricultural traceability. The pilot uses export durian and includes an operations workspace and public QR lookup. Use the VTA specification and backlog in the parent workspace's `docs/` directory to confirm story scope and acceptance criteria. Use the current API contract for implementation details.

- The current stack is React, TypeScript, Vite, Ant Design, React Router, and TanStack Query. Prefer existing components and conventions. Add a dependency when it solves a concrete need.
- Keep pilot decisions tied to the relevant story. If an open decision changes data, permissions, or a confirmation step, call out what it affects and continue with the parts that are clear.
- Use product and unit data from the contract. Keep the pilot's durian-specific assumptions local so other products can be added later.
- Cover the loading, empty, error, and success states that apply to the change. For code changes, use `npm run lint`, `npm run format:check`, and `npm run build` as the normal handoff checks.
