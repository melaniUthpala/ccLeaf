import { createFileRoute } from "@tanstack/react-router";
import { Aperture } from "lucide-react";
import { AnimationGrid } from "@/components/app/AnimationGrid";
import { BannerChip, FeatureBanner } from "@/components/app/FeatureBanner";
import { BrowseAllButton, SectionHeader } from "@/components/app/SectionHeader";
import { ShowMoreButton } from "@/components/app/ShowMoreButton";
import { appCollections } from "@/data/app-collections";
import { newDrops } from "@/data/animations";
import { pageHead } from "@/lib/page-head";

export const Route = createFileRoute("/app/new-drops")({
  head: () => pageHead("New Drops", "Fresh weekly animation drops."),
  component: NewDrops,
});

function NewDrops() {
  return (
    <div className="pb-16">
      <FeatureBanner
        className="m-4"
        chip={<BannerChip left="NEW" right="MOTION GRAPHICS" small />}
        heading="New weekly drops"
        uppercase
        text="Every collection is a themed animation set, made for a faster workflow from start to export."
        cta={{ label: "Explore all", to: "/app/collections" }}
        collection={appCollections[1]}
        collectionIcon={<Aperture className="h-[18px] w-[18px] shrink-0 text-white" />}
        columns="lg:grid-cols-[minmax(0,5.2fr)_minmax(0,9.2fr)]"
      />

      <div className="mx-auto mt-[35px] w-full max-w-[1260px] px-[clamp(14px,4vw,52px)]">
        <SectionHeader title="Fresh drops" subtitle="Recently added animations!" action={<BrowseAllButton icon />} />
        <AnimationGrid items={newDrops} className="mt-[17px]" />
        <ShowMoreButton to="/app/animations" />
      </div>
    </div>
  );
}
