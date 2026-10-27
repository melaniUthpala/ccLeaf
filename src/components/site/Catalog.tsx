import { catalog } from "@/data/site";
import { categories } from "@/data/content";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";

export function Catalog() {
  return (
    <section className="section-wrap">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-xl">
          <p className="text-sm font-bold uppercase text-lime">{catalog.eyebrow}</p>
          <h2 className="mt-2 font-display text-3xl font-bold">{catalog.title}</h2>
          <p className="mt-3 text-muted-foreground">{catalog.description}</p>
        </div>
         <Button asChild variant="secondary" className="btn-light"><Link to="/discover">{catalog.cta}</Link></Button>
      </div>
      <div className="mt-8 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
        {categories.map((c) => (
          <Link key={c.title} to="/c/$category" params={{category:c.slug}} className="group min-w-0">
            <div className="overflow-hidden rounded-3xl border border-border">
              {c.video ? (
                <video src={c.video} autoPlay loop muted playsInline preload="metadata" aria-label={c.title} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" />
              ) : (
                <img src={c.img} alt={c.title} loading="lazy" width={992} height={672} className="aspect-video w-full object-cover transition duration-500 group-hover:scale-105" />
              )}
            </div>
            <div className="pt-4">
              <h3 className="font-display text-lg font-bold uppercase transition-colors group-hover:text-[#8b5cf6]">{c.title}</h3>
              <p className="mt-1 text-sm text-muted-foreground transition-colors group-hover:font-semibold group-hover:text-white">{c.text}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}