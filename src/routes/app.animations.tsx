import { createFileRoute } from "@tanstack/react-router";
import { AllAnimationsPage } from "@/components/app/AllAnimationsPage";
import { categoryIds } from "@/data/animations";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/animations")({
  // ?q=search words   ?tab=reminders|gaming|challenges|insights|basics
  validateSearch: (search: Record<string, unknown>): { q?: string; tab?: string } => ({
    q: typeof search.q === "string" && search.q ? search.q : undefined,
    tab: typeof search.tab === "string" && (categoryIds as string[]).includes(search.tab) ? search.tab : undefined,
  }),
  head: () => pageHead("All animations", "Search every motion graphic."),
  component: AllAnimations,
});

function AllAnimations() {
  const { q, tab } = Route.useSearch();
  return <AllAnimationsPage q={q} tab={tab} />;
}
