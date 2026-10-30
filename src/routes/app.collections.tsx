import { createFileRoute } from "@tanstack/react-router";
import { CollectionsPage } from "@/components/app/CollectionsPage";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/collections")({
  head: () => pageHead("Collections", "Your motion library in one place."),
  component: CollectionsPage,
});
