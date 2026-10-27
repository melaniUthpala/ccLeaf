import { Play } from "lucide-react";
import { hero } from "@/data/site";
import { oneline, twoline, threeline } from "@/data/heroImages";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Preview } from "./Preview";

function Column({ images, reverse }: { images: string[]; reverse?: boolean }) {
  const list = [...images, ...images];
  return (
    <div className="h-full overflow-hidden">
      <div className={reverse ? "animate-scroll-down" : "animate-scroll-up"}>
        {list.map((src, i) => (
          <img key={i} src={src} alt="" width={992} height={672} className="mb-4 w-full rounded-xl border border-border object-cover" />
        ))}
      </div>
    </div>
  );
}

export function Hero() {
  const [demo, setDemo] = useState(false);
  return (
    <section className="hero-bg relative overflow-hidden">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-6 lg:grid-cols-2">
        <div className="py-16 lg:py-20">
          <p className="text-sm font-bold uppercase text-pink">{hero.eyebrow}</p>
          <h1 className="mt-3 font-display text-4xl font-bold leading-tight md:text-5xl">
            {hero.titleStart} <span className="text-lime">{hero.titleHighlight}</span>
          </h1>
          <p className="mt-6 max-w-lg leading-relaxed text-muted-foreground">{hero.description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-8">
            <Button asChild size="lg" className="btn-primary min-w-48"><Link to="/register">{hero.cta}</Link></Button>
            <Button variant="ghost" onClick={() => setDemo(true)} className="text-muted-foreground">
              <Play className="h-4 w-4 fill-current" /> {hero.secondary}
            </Button>
          </div>
        </div>
        <div className="grid h-[210px] grid-cols-3 gap-3 pb-4 [mask-image:linear-gradient(to_bottom,transparent,#000_14%,#000_86%,transparent)] lg:h-[540px] lg:gap-4 lg:pb-0 lg:[mask-image:none]">
          <Column images={oneline} />
          <Column images={twoline} reverse />
          <Column images={threeline} />
        </div>
      </div>
      {demo && <div className="modal-backdrop" onClick={() => setDemo(false)}><div role="dialog" aria-modal="true" aria-label="Animation demo" className="modal-panel" onClick={e => e.stopPropagation()}><Preview onClose={() => setDemo(false)} /></div></div>}
    </section>
  );
}