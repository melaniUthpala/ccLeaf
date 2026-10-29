import { createFileRoute } from "@tanstack/react-router";
import { PagePlaceholder } from "@/components/app/PagePlaceholder";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/new-drops")({
  head: () => pageHead("New Drops", "Fresh weekly animation drops."),
  component: () => <PagePlaceholder title="New Drops" note="Built in Step 3: NEW WEEKLY DROPS hero + Fresh drops grid." />,
});
