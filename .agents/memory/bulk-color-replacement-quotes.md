---
name: Bulk Color Replacement — Quote Boundaries
description: Lessons from replacing hardcoded colors with semantic hsl() tokens across a Tailwind v4 React site.
---

When replacing hardcoded hex/rgba values with `hsl(var(--token))` across a large React + TypeScript codebase, the replacement must preserve JavaScript string boundaries in inline styles and template literals.

**Why:** A naive regex that injects `'hsl(var(--token))'` (with surrounding quotes) into an already-quoted string such as `'1px solid rgba(255,255,255,0.06)'` produces `'1px solid 'hsl(var(--token))''`, which is a syntax error. The same replacement can also break gradient strings, object literals, ternary fallbacks, and template-literal expressions.

**How to apply:**
1. Prefer a one-time, auditable script over a series of independent fixes. The earlier fixes can re-break each other if they run in the wrong order.
2. When the value sits inside an existing string (e.g., `border: '1px solid rgba(...)'`), replace the inner color value *without* adding new quotes: `'1px solid hsl(var(--token))'`.
3. When the value is a standalone expression in an object or ternary (e.g., `color: hsl(var(--token))` or `x ?? hsl(var(--token))`), wrap it as a string: `'hsl(var(--token))'`.
4. Use a state machine or robust regex that distinguishes between inside-string and outside-string contexts, but be aware of apostrophes in JSX text (e.g., `Let's Talk`) that can confuse simple quote detectors.
5. After the bulk replacement, run the production build immediately; esbuild will surface the first syntax error that the eye might miss.
