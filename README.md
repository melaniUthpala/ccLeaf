# ccLeaf Website

A responsive marketing website for a motion-graphics platform, built with React, TanStack Start and Tailwind CSS. It includes a home page with video previews, an animation catalog, pricing, FAQ, contact and account screens.

## Live Demo

[Visit ccLeaf Website](https://ccleaf-recreation.vercel.app/)

> Learning project: the layout is a recreation of the public ccleaf.com website. Accounts, payments, support and video rendering are not connected – all forms are demo only.

## Features

- Home page: hero with scrolling previews, creators marquee, categories, editor preview, tool icons, 3-step workflow, benefits, results, testimonials, FAQ and call-to-action
- Discover page: video catalog with category tabs, sort and filter
- Pricing, Features, FAQ, Contact, About, Affiliates, Status and legal pages
- Login and Create account screens with password rules and show/hide password

## Tech stack

- React 19 + TypeScript
- TanStack Start + TanStack Router
- Tailwind CSS v4
- Vite
- Bun

## Getting started

```bash
bun install
bun run dev --port 8080
```

Open http://localhost:8080

Production build:

```bash
bun run build
```

## Project structure

```text
src/
  routes/       pages (index, discover, contact, login, register, ...)
  components/   shared UI (Header, Footer, Hero, HomeSections, AccountForm, ...)
  data/         editable content (site.ts, content.ts, catalog.ts, creators.ts, ...)
  assets/       images
public/         favicon, robots.txt
```

See [GUIDE.md](GUIDE.md) for how to edit text, images, colors and how to deploy.

## Author

Melani Uthpala – [GitHub](https://github.com/melaniUthpala)

## Dashboard (`/app`) — demo only

After login the user lands in a replica of the ccLeaf app dashboard.

- **Login is a demo**: any email + any password works. The session is `localStorage["ccleaf-user"]` (`src/lib/auth.ts`). `/app/*` redirects to `/login` when nobody is signed in. Sign out returns to `/`.
- **Routes**: `/app` (For you), `/app/new-drops`, `/app/animations` (supports `?q=` and `?tab=`), `/app/collections`, `/app/plans` (same pricing content as `/plans`, plus the dashboard footer), `/app/animation/:id` (the "original" page of one animation: demo editor with preview, customise panel, export popup).
- **Saved in the browser**: pins `ccleaf-pins`, hearted animations `ccleaf-favs`, collections `ccleaf-collections` and `ccleaf-collection-items`, sidebar state `ccleaf-sidebar-collapsed`.
- **Not included**: real rendering / export (needs a backend). The editor only changes a demo preview (text, colours, image, speed, scale); Export and Snap show a message.
- **Git**: work lives on the branch `dashboard`. Do not merge it into `main` (main is deployed publicly on Vercel).
