import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/app/PagePlaceholder";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/animations")({
  // sidebar search sends ?q=... ; tabs will use ?tab=...
  validateSearch: (search: Record<string, unknown>): { q?: string; tab?: string } => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
    tab: typeof search.tab === "string" && search.tab ? search.tab : undefined,
  }),
  head: () => pageHead("All animations", "Search every motion graphic."),
  component: AllAnimations,
});

function AllAnimations() {
  const { q } = Route.useSearch();
  return <PagePlaceholder title="All animations" note={q ? `You searched for "${q}". The grid is built in Step 3.` : "Built in Step 3: SEARCH MOTION GRAPHICS, tabs, Filter/Sort, grid, Show more."} />;
}
