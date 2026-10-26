import { createFileRoute } from "@tanstack/react-router";
import { Hero } from "@/components/site/Hero";
import { Stats } from "@/components/site/Stats";
import { Catalog } from "@/components/site/Catalog";
import { EditorTools } from "@/components/site/EditorTools";
import { Workflow, Benefits, Results, Testimonials, FinalCTA } from "@/components/site/HomeSections";
import { FAQSection } from "@/components/site/FAQSection";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ccLeaf - Home" },
      { name: "description", content: "Customize studio-quality motion graphics for your videos in seconds." },
      { property: "og:title", content: "ccLeaf - Home" },
      { property: "og:description", content: "Customize studio-quality motion graphics for your videos in seconds." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Hero />
      <Stats />
      <Catalog />
      <EditorTools />
      <Workflow />
      <Benefits />
      <Results />
      <Testimonials />
      <FinalCTA />
      <FAQSection />
    </main>
  );
}
