# Personal Branding Website — Muhamad Fikri

A premium single-page personal branding website for Muhamad Fikri, a multidisciplinary professional at the intersection of AI, digital marketing, project management, technical writing, education, and communication.

## Run & Operate

- `pnpm --filter @workspace/personal-brand run dev` — run the web app (requires `PORT` and `BASE_PATH` env vars)
- `PORT=3000 BASE_PATH=/ pnpm --filter @workspace/personal-brand run build` — production build
- `pnpm run typecheck` — full typecheck across all packages
- Required env for this artifact: `PORT`, `BASE_PATH` (e.g., `PORT=3000 BASE_PATH=/`)

## Stack

- React 19 + Vite + TypeScript
- Tailwind CSS v4 with custom `@theme inline` tokens
- Framer Motion for scroll and entrance animations
- react-hook-form + zod for contact form validation
- lucide-react for icons
- embla-carousel-react (no longer used on this page; installed in workspace)

## Where things live

- `artifacts/personal-brand/index.html` — page shell, dark-mode init script, SEO meta, JSON-LD
- `artifacts/personal-brand/src/pages/Home.tsx` — section layout and order
- `artifacts/personal-brand/src/data/content.ts` — single source of truth for all personal content (expertise, projects, skills, certifications, timeline, etc.)
- `artifacts/personal-brand/src/components/sections/` — one file per section
- `artifacts/personal-brand/src/components/layout/` — Navbar and Footer
- `artifacts/personal-brand/src/index.css` — Tailwind v4 setup, custom utilities, chip styles, grid backgrounds

## Architecture decisions

- Dark mode is applied to the `<html>` element via an inline script in `index.html` (default dark). The theme toggle in Navbar updates the same class and persists to `localStorage`.
- Content is centralized in `src/data/content.ts` so personal details, certifications, and projects are easy to update without touching components.
- All paid-service / package language was removed; dedicated competency sections replaced the old Services and Metrics sections.
- The contact form currently submits to `console.log` with a simulated delay; a real backend integration can replace `onSubmit` in `Contact.tsx` later.
- CV download link in Hero points to `/cv-muhamad-fikri.pdf` — upload a real PDF to the `public` folder and update the path if needed.
- The hero portrait is a styled placeholder container. Replace the inner placeholder with an `<img>` tag when a real portrait is available.

## Product

- Hero with portrait frame, headline, subheadline, and CTAs.
- About section based on real academic and professional background.
- Expertise, Skills, Certifications, and Timeline.
- Realistic placeholder projects with challenge, solution, role, technologies, outcomes, and lessons.
- Dedicated sections: Teaching & Mentoring, Technical Writing, Digital Marketing, Project Management, AI & Technology.
- Contact form with validation and direct links.

## User preferences

- Keep the existing dark-mode-first, premium visual identity.
- Do not redesign the site; update content and structure to reflect the real CV.
- Muhamad Fikri is the correct name across the site.
- The portrait and CV are placeholders until real assets are uploaded.

## Gotchas

- `vite.config.ts` requires `PORT` and `BASE_PATH` environment variables for both dev and build.
- Tailwind v4 does not support `@apply` for custom utility classes defined in the same file; inline the CSS properties directly.
- The `SKILLS` data shape must be an array of `{ category, description, items }` objects because `Skills.tsx` iterates with `.map()`.
- Avoid putting `class="dark"` on a React wrapper div; it must live on `<html>` for the toggle to work.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details.
- See `.local/skills/react-vite` for React + Vite conventions on Replit.
