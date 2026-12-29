---
trigger: model_decision
description: Use when designing or reviewing web UI, responsive layouts, typography, or accessibility.
---

# UI and Typography

- VTA is a responsive web application in the current scope. Mobile support means using the same web app in phone browsers. Native iOS and Android apps are outside the current scope.
- Start with Ant Design components and the VTA theme. Keep repeated colors, spacing, and typography in shared tokens when useful. The current green palette and system font are defaults that can evolve with the design.
- Prefer a consistent type hierarchy and verify Vietnamese diacritics. Use monospace for technical identifiers when it helps people compare serials or batches.
- Design QR lookup and field scanning around phone use. Keep the current object, scan feedback, and main action easy to reach. For desktop operations, let tables use available width and provide a workable narrow-screen layout.
- Let layouts reflow across phone, tablet, and desktop. Keep primary actions usable by touch, adapt navigation and forms to narrow screens, and avoid page-wide horizontal scrolling. Wide tables may scroll within their own container when needed.
- Use clear labels, keyboard access, and visible focus. Pair status colors with text.
- For layout changes, check representative viewport widths such as 360, 768, 1024, and 1440 CSS px with both Vietnamese and English copy. Use the widths as test points and adjust breakpoints when the content needs them.
