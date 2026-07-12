---
name: Personal Brand Site — Dark Mode Pattern
description: How dark mode is initialized in the personal brand site to avoid flash and make the toggle work
---

The dark class must be placed on the `<html>` element via an inline `<script>` in `index.html`, NOT on a React wrapper `<div>`. Placing it on a wrapper div hardcodes dark mode and breaks the toggle.

**Why:** Tailwind's `@custom-variant dark (&:is(.dark *))` scopes dark styles to any element with an ancestor that has `.dark`. If the wrapper div always has `.dark`, the theme toggle (which toggles `document.documentElement.classList`) has no effect.

**How to apply:**
- `index.html` has an inline `<script>` that reads `localStorage.getItem('theme')` and conditionally removes the `dark` class from `<html>`. Default is `dark` (the `<html>` tag has `class="dark"` hardcoded as the no-JS fallback).
- Navbar theme toggle calls `document.documentElement.classList.toggle('dark', next)` and writes to `localStorage`.
- React wrapper `<div>` has no dark class — it inherits from `<html>`.
