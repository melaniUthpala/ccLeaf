import { createFileRoute } from "@tanstack/react-router";
import { AppFooter } from "@/components/app/AppFooter";
import { PricingPage } from "@/components/site/PricingPage";
import { pageHead } from "@/lib/page-head";
import { brand } from "@/data/site";

// Same pricing content as the public /plans page, but inside the dashboard
// top bar and with the dashboard footer.
export const Route = createFileRoute("/app/plans")({
  head: () => pageHead("Plans & pricing", `Compare Essential, Plus and Ultimate ${brand.name} plans.`),
  component: AppPlans,
});

function AppPlans() {
  return (
    <>
      <PricingPage inApp />
      <AppFooter />
    </>
  );
}
