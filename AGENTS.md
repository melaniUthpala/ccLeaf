# Project notes

- Package manager: Bun (`bun install`, `bun run dev --port 8080`, `bun run build`).
- Shared navigation and footer live in the root shell (`src/routes/__root.tsx`); each page file in `src/routes/` owns its content and head metadata.
- The `/login` and `/register` pages hide the header and footer (see `__root.tsx`).
- Editable content lives in `src/data/` (`site.ts`, `content.ts`, `catalog.ts`, `creators.ts`, `testimonials.ts`, `toolIcons.ts`). Images live in `src/assets/`.
- Forms are demo only. Keep browser interactions local; no account, payment or rendering service is connected.
- Dashboard (`/app/*`): demo login only (any email + password). Session = localStorage key `ccleaf-user` (see `src/lib/auth.ts`); pins = `ccleaf-pins` (`src/lib/pins.ts`). `AccountForm` saves the user and goes to `/app`. The layout route is `src/routes/app.tsx` -> `src/components/app/AppShell.tsx`. `__root.tsx` hides the site Header/Footer on `/app` routes. `/app/plans` reuses `PricingPage` (shared with `/plans`) plus `AppFooter`.
- Work on the git branch `dashboard`; do NOT merge into `main` (main is deployed publicly on Vercel).
