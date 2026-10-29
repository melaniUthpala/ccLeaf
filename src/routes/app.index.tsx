import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { AnimationGrid } from "@/components/app/AnimationGrid";
import { CollectionBanner } from "@/components/app/CollectionBanner";
import { ForYouHero } from "@/components/app/ForYouHero";
import { BrowseAllButton, SectionHeader } from "@/components/app/SectionHeader";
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
          <CollectionBanner collection={appCollections[0]} />
        </div>

        <section className="mt-[75px]">
          <SectionHeader title="Trends for you" subtitle="Most popular trends based on your preferences" action={<BrowseAllButton />} />
          <AnimationGrid items={trends} className="mt-[17px]" />
          <div className="mt-5 flex justify-center">
            <Link
              to="/app/animations"
              className="flex h-[38px] items-center gap-2 rounded-[14px] border border-[#23242a] bg-[#121216] px-8 text-[15px] text-[#d4d4d8] transition-colors hover:border-[#34353d] hover:text-white"
            >
              <ArrowUpRight className="h-4 w-4" /> Show more
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
