import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { ChevronDown, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Catalog } from "@/components/site/Catalog";
import { FAQSection } from "@/components/site/FAQSection";
import { Logo } from "@/components/site/Logo";
import { catalog } from "@/data/catalog";
import { brand } from "@/data/site";
import { pageHead } from "@/lib/page-head";
import decorTopLeft from "@/assets/decor/decor-top-left.webp";
import decorBottomRight from "@/assets/decor/decor-bottom-right.webp";

export const Route = createFileRoute("/discover")({
  head: () => pageHead("Animations", `Browse ${brand.name}'s designer-made animation catalog for every niche.`),
  component: Discover,
});

const tabs = ["All", "Reminders", "Gaming", "Challenges", "Insights", "Basics"];

function Dropdown({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <label className="flex items-center gap-1.5 text-[15px] text-muted-foreground">
      {label}
      <span className="relative font-semibold text-foreground">
        <select value={value} onChange={(e) => onChange(e.target.value)} className="cursor-pointer appearance-none bg-transparent pr-5 outline-none">
          {options.map((o) => <option key={o} className="bg-black">{o}</option>)}
        </select>
        <ChevronDown className="pointer-events-none absolute right-0 top-1/2 h-4 w-4 -translate-y-1/2" />
      </span>
    </label>
  );
}

function Discover() {
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("Staff Picked");
  const [filter, setFilter] = useState("All");

  const filtered = useMemo(() => {
    const list = catalog.filter((a) => (category === "All" || a.category === category) && (filter === "All" || a.isNew));
    if (sort === "A–Z") return [...list].sort((a, b) => a.title.localeCompare(b.title));
    if (sort === "Newest") return [...list].reverse();
    return list;
  }, [category, sort, filter]);

  const dots = "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px) 0 0 / 20px 20px, radial-gradient(120% 90% at 50% 100%, rgba(99,52,230,0.38) 0%, #160c33 55%, #07040f 100%)";

  return (
    <main>
      <section className="section-wrap pb-0">
        <h1 className="page-title">Discover {brand.name}'s animation catalog</h1>
        <p className="mt-4 max-w-3xl leading-relaxed text-muted-foreground">Designer-made animations for gaming, documentaries, SaaS, finance, and every niche in between. Customize the text, colors, images, and values right in your browser.</p>
      </section>
      <Catalog />

      <section className="px-5 pb-16 pt-4" style={{ overflowX: "clip" }}>
        <div className="mx-auto max-w-[1389px]">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 className="font-display font-bold" style={{ fontSize: 26 }}>Browse the catalog</h2>
            <div className="flex items-center gap-8">
              <Dropdown label="Sort:" value={sort} onChange={setSort} options={["Staff Picked", "Newest", "A–Z"]} />
              <Dropdown label="Filter:" value={filter} onChange={setFilter} options={["All", "New"]} />
            </div>
          </div>

          <div className="mt-5 flex flex-wrap gap-1">
            {tabs.map((t) => (
              <button
                key={t}
                type="button"
                aria-pressed={category === t}
                onClick={() => setCategory(t)}
                className={`h-[34px] rounded-full px-[14px] text-[15px] font-medium transition-colors ${category === t ? "bg-[#1c1c1e] text-white" : "text-white/65 hover:text-white"}`}
              >
                {t}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-x-[38px] gap-y-[37px] sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((a) => (
              <Link
                key={a.id}
                to="/register"
                className="group -m-[11px] block rounded-[26px] border border-transparent p-[10px] transition-colors hover:border-[#1d4a63] hover:bg-white/[0.03]"
              >
                <div className="relative aspect-video overflow-hidden rounded-[18px]" style={{ background: "#0c0c0e" }}>
                  {a.video ? (
                    <video src={a.video} autoPlay loop muted playsInline preload="metadata" className="h-full w-full object-cover" />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2">
                      <Logo className="h-9 w-auto text-white/20" />
                      <span className="text-xs text-white/40">Preview coming soon</span>
                    </div>
                  )}
                  {a.isNew && (
                    <span className="absolute left-[6px] top-[6px] rounded-[4px] bg-lime px-[6px] text-[10px] font-extrabold leading-[17px] text-lime-foreground">NEW</span>
                  )}
                </div>
                <p className="mt-3 flex items-center justify-center gap-2 text-[15px] font-medium text-white/90">
                  {a.icon === "star" ? (
                    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#3bc9ff" aria-hidden="true"><path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" /></svg>
                  ) : (
                    <Zap className="h-4 w-4 shrink-0 fill-current text-pink" />
                  )}
                  {a.title}
                </p>
              </Link>
            ))}
          </div>
          {filtered.length === 0 && <p className="py-16 text-center text-muted-foreground">No animations found.</p>}

          <div className="relative mx-auto mt-16 text-center" style={{ maxWidth: 872, borderRadius: 56, border: "1px solid rgba(124, 92, 255, 0.45)", background: dots, padding: "44px 24px" }}>
            <img src={decorTopLeft} alt="" className="pointer-events-none absolute hidden select-none lg:block" style={{ left: "5%", top: 72, width: 191, transform: "translate(-50%, -50%) rotate(12deg)" }} />
            <img src={decorBottomRight} alt="" className="pointer-events-none absolute hidden select-none lg:block" style={{ left: "90.5%", bottom: 34, width: 245, transform: "translate(-50%, 50%) rotate(-10deg)" }} />
            <h2 className="relative font-display font-bold leading-tight" style={{ fontSize: 28 }}>Explore the entire<br />catalog completely for free!</h2>
            <Button asChild size="lg" className="btn-primary relative mt-6" style={{ height: 64, width: 340, maxWidth: "100%", borderRadius: 16, fontSize: 22, fontWeight: 700 }}>
              <Link to="/register">Try for free</Link>
            </Button>
          </div>
        </div>
      </section>

      <FAQSection />
    </main>
  );
}