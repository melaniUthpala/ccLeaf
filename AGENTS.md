# Project notes

- Package manager: Bun (`bun install`, `bun run dev --port 8080`, `bun run build`).
- Shared navigation and footer live in the root shell (`src/routes/__root.tsx`); each page file in `src/routes/` owns its content and head metadata.
- The `/login` and `/register` pages hide the header and footer (see `__root.tsx`).
- Editable content lives in `src/data/` (`site.ts`, `content.ts`, `catalog.ts`, `creators.ts`, `testimonials.ts`, `toolIcons.ts`). Images live in `src/assets/`.
- Forms are demo only. Keep browser interactions local; no account, payment or rendering service is connected.