import { createFileRoute } from "@tanstack/react-router";
import { PricingPage } from "@/components/site/PricingPage";
import { pageHead } from "@/lib/page-head";
import { brand } from "@/data/site";

export const Route = createFileRoute("/plans")({
  head: () => pageHead("Plans & pricing", `Compare Essential, Plus and Ultimate ${brand.name} plans.`),
  component: PricingPage,
});
