# ccLeaf Website – Developer Guide

## About

This is a React website for a motion-graphics platform. The layout is a learning recreation of the public ccleaf.com site. Accounts, payments, support delivery and video rendering are **not connected** – forms only show demo messages.

## Technologies

- **React 19** – UI components
- **TanStack Start + Router** – framework and page routing (`src/routes`)
- **TypeScript** – typed JavaScript
- **Tailwind CSS v4** – styling (`src/styles.css`)
- **Vite** – dev server and build tool
- **lucide-react** – icons
- **Bun** – package manager

## Run it

1. Install [VS Code](https://code.visualstudio.com) and [Bun](https://bun.sh).
2. Open the project folder in VS Code.
3. In the terminal:

```bash
bun install
bun run dev --port 8080
```

4. Open http://localhost:8080. Pages update when you save a file. `Ctrl + C` stops the server.

## Project structure

| Path | What it holds |
|---|---|
| `src/routes/` | One file per page (`index.tsx`, `discover.tsx`, `contact.tsx`, `login.tsx`, `register.tsx`, `plans.tsx`, ...) |
| `src/components/site/` | Header, Footer, Hero, HomeSections, Catalog, EditorTools, Stats, FAQSection, AccountForm, Logo |
| `src/data/` | Content: `site.ts`, `content.ts`, `catalog.ts`, `creators.ts`, `testimonials.ts`, `toolIcons.ts` |
| `src/assets/` | Images (categories, steps, benefits, results, decor, creators, tools, ...) |
| `src/styles.css` | Colors, fonts, global styles |
| `public/` | `favicon.ico`, `robots.txt` |

## How to change things

| I want to change | File |
|---|---|
| Brand name, top banner, hero text, numbers | `src/data/site.ts` |
| FAQ, plans, categories, benefits, steps | `src/data/content.ts` |
| Discover catalog cards and videos | `src/data/catalog.ts` |
| Creators in the scrolling row | `src/assets/creators/` and `src/data/creators.ts` |
| Testimonials | `src/data/testimonials.ts` |
| Tool icons ("Works with your setup") | `src/assets/tools/` and `src/data/toolIcons.ts` |
| Logo | `src/components/site/Logo.tsx` |
| Colors | `src/styles.css` (`:root` variables) |
| Fonts | `src/routes/__root.tsx` and `src/styles.css` |
| Browser tab titles | `src/lib/page-head.ts` |
| Login / Create account screens | `src/components/site/AccountForm.tsx` |

Tips:

- Only edit the text inside `"..."` quotes. Do not delete commas or brackets.
- To replace an image, keep the same file name in the same folder.
- To add a new page, create a file in `src/routes/` (for example `services.tsx`) and the URL `/services` is created.

## Build and deploy

```bash
bun run build
```

1. Push the project to a GitHub repository (`node_modules` is ignored by `.gitignore`).
2. Import the repository in Cloudflare (Workers & Pages), Vercel or Netlify.
3. Build command: `bun run build`.

## Troubleshooting

- **`npm install` fails with an "edgesOut" error** – use Bun (`bun install`). The project is set up for Bun.
- **White page** – open the browser console (F12) and the terminal to read the error, then undo the last edit with `Ctrl + Z`.
- **Image not showing** – check the file name and the import path (capital letters matter).
- **`bun` is not recognized** – close the terminal, open a new one, and try again.

## Notes

- Sample prices, statistics and creator content are placeholders. Replace them with real information before real use.
- Login, payments, affiliate tracking and exports are demo screens only.
## Dashboard (`/app`)

| What | Where |
| --- | --- |
| Login / session (demo) | `src/lib/auth.ts`, `src/components/site/AccountForm.tsx` |
| Layout (top bar, sidebar, drawer, toast) | `src/routes/app.tsx`, `src/components/app/AppShell.tsx`, `TopBar.tsx`, `Sidebar.tsx` |
| Editor page (`/app/animation/:id`) | `src/routes/app.animation.$id.tsx`, `src/components/editor/*` |
| Pages | `src/routes/app.index.tsx`, `app.new-drops.tsx`, `app.animations.tsx`, `app.collections.tsx`, `app.plans.tsx` |
| Animation list (titles, icons, NEW) | `src/data/animations.ts` |
| Preview videos (title -> thumb + preview mp4 URL), tab icons | `src/data/animation-videos.ts` |
| Featured collections (name, count, image) | `src/data/app-collections.ts` |
| Tab guess for the All animations page | `categoryOf()` in `src/data/animations.ts` |

**Add a preview video**: open `src/data/animation-videos.ts` and add `"Exact Title": { thumb: "https://...mp4", preview: "https://...mp4" },` (`preview` is optional; the editor page uses it, cards use `thumb`). Animations without a video show the dark ccLeaf pattern.

**Add an animation**: add one line to the `seed` list in `src/data/animations.ts`, then (optionally) add its title to `forYou`, `trends` or `newDrops`.
