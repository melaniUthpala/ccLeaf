import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/app/PagePlaceholder";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/collections")({
  head: () => pageHead("Collections", "Your motion library in one place."),
  component: () => <PagePlaceholder title="My collections" note="Built in Step 3: MY COLLECTIONS banner, empty state, Create new collection." />,
});
