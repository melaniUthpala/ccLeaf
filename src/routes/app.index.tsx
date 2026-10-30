import { createFileRoute } from "@tanstack/react-router";
import { AnimationGrid } from "@/components/app/AnimationGrid";
import { BannerChip, FeatureBanner } from "@/components/app/FeatureBanner";
import { ForYouHero } from "@/components/app/ForYouHero";
import { BrowseAllButton, SectionHeader } from "@/components/app/SectionHeader";
import { ShowMoreButton } from "@/components/app/ShowMoreButton";
import { appCollections } from "@/data/app-collections";
import { forYou, trends } from "@/data/animations";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/")({
  head: () => pageHead("For you", "Animations picked for you."),
  component: ForYou,
});

function ForYou() {
  return (
    <div className="pb-16">
      <ForYouHero />

      <div className="mx-auto w-full max-w-[1260px] px-[clamp(14px,4vw,52px)]">
        <section>
          <SectionHeader title="Animations for you" subtitle="Recommended based on your preferred content platforms." action={<BrowseAllButton icon />} />
          <AnimationGrid items={forYou} className="mt-[17px]" />
        </section>

        <div className="mt-[70px]">
          <FeatureBanner
            chip={<BannerChip left="COLLECTIONS" right="FOR YOU" />}
            heading="Animations that were made to go together"
            text="Every collection is a themed animation set, made for a faster workflow from start to export."
            cta={{ label: "See all collection", to: "/app/collections" }}
            collection={appCollections[0]}
          />
        </div>

        <section className="mt-[75px]">
          <SectionHeader title="Trends for you" subtitle="Most popular trends based on your preferences" action={<BrowseAllButton />} />
          <AnimationGrid items={trends} className="mt-[17px]" />
          <ShowMoreButton to="/app/animations" />
        </section>
      </div>
    </div>
  );
}
