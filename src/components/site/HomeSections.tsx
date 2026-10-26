import { Link } from "@tanstack/react-router";
import { Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { steps, benefits } from "@/data/content";
import { testimonials } from "@/data/testimonials";
import unlimitedPreviews from "@/assets/unlimited-previews.webp";
import resultsRetention from "@/assets/results/results-retention.webp";
import resultsGrowth from "@/assets/results/results-growth.webp";
import resultsViral from "@/assets/results/results-viral.webp";
import decorTopLeft from "@/assets/decor/decor-top-left.webp";
import decorTopRight from "@/assets/decor/decor-top-right.webp";
import decorBottomLeft from "@/assets/decor/decor-bottom-left.webp";
import decorBottomRight from "@/assets/decor/decor-bottom-right.webp";

export function Workflow() {
  const tones = ["--lime", "--cyan", "--pink"];
  return (
    <section className="section-wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow text-cyan">Three clicks to studio-grade</p>
          <h2 className="section-title mt-3">From idea to export in under 60 seconds</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">Pick a proven animation, make it match your style, and export a polished motion graphic ready for your editor.</p>
        </div>
        <Button asChild variant="secondary" className="btn-light h-14 px-7 text-lg"><Link to="/register">Create free account</Link></Button>
      </div>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {steps.map((s, i) => (
          <div key={s.title} className="relative aspect-[1.2/1] overflow-hidden rounded-3xl border border-border bg-background">
            <img src={s.img} alt={s.title} width={992} height={672} loading="lazy" className="absolute inset-0 h-full w-full object-cover" />
            <div
              className="absolute inset-x-0 bottom-0 px-5 pb-5 pt-20"
              style={{ background: "linear-gradient(to top, #000 0%, rgba(0,0,0,.85) 45%, transparent 100%)" }}
            >
              <div className="flex items-center justify-between gap-3">
                <h3 className="flex items-center gap-3 font-display text-xl font-bold text-white">
                  <span
                    className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm font-bold"
                    style={{ background: `color-mix(in oklch, var(${tones[i % 3]}) 22%, transparent)`, color: `var(${tones[i % 3]})` }}
                  >
                    {i + 1}
                  </span>
                  {s.title}
                </h3>
                <span className="text-sm font-semibold text-lime">{s.time}</span>
              </div>
              <p className="mt-3 text-sm text-white/85">{s.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
export function Benefits() {
  return <div className="dot-background"><section className="section-wrap text-center"><p className="eyebrow text-lime">No limits</p><h2 className="section-title mt-3 uppercase">Unlimited previews</h2><p className="mx-auto mt-4 max-w-3xl text-muted-foreground">Test every change before you export. No wasted downloads, no settling for almost right.</p><div className="mx-auto mt-10 w-full"><img src={unlimitedPreviews} alt="Unlimited previews: customize colors and text, then preview before you export" loading="lazy" className="block w-full" /></div></section>{benefits.map((b, i) => (
      <section key={b.title} className={`section-wrap benefit-row ${i % 2 ? "benefit-reverse" : ""}`}>
        <div className="max-w-[35rem]">
          <p className={`eyebrow font-display text-${b.tone}`} style={{ fontSize: 17 }}>{b.eyebrow}</p>
          <h2 className="section-title mt-3">{b.title}</h2>
          <p className="mt-5 text-base leading-[1.7] text-foreground/80">{b.text}</p>
        </div>
        <img src={b.img} alt={b.title} loading="lazy" className="h-auto w-full" />
      </section>
    ))}</div>;
}
export function Results() {
  const items = [
    { title: "Higher viewer retention", tone: "lime", img: resultsRetention },
    { title: "Consistent channel growth", tone: "cyan", img: resultsGrowth },
    { title: "More viral videos", tone: "pink", img: resultsViral },
  ];
  return (
    <section className="section-wrap">
      <div className="section-heading">
        <div>
          <p className="eyebrow font-display text-cyan" style={{ fontSize: 18 }}>Proven results</p>
          <h2 className="section-title mt-3" style={{ fontSize: "clamp(24px, 2.2vw, 30px)" }}>Better production turns into <span className="text-cyan">real results</span></h2>
          <p className="mt-3 text-base text-foreground/80">Retain viewers longer, establish a signature style, and keep quality consistent.</p>
        </div>
        <Button asChild variant="secondary" className="btn-light h-14 px-7 text-lg"><Link to="/register">Create free account</Link></Button>
      </div>
      <div className="mt-10 rounded-[2rem] px-6 pb-8 pt-10 md:px-11" style={{ background: "#0d0d0d" }}>
        <div className="grid gap-10 lg:gap-x-[100px] md:grid-cols-3">
          {items.map((r) => (
            <div key={r.title}>
              <h3 className={`font-display text-[21px] font-bold leading-tight tone-${r.tone}`}>{r.title}</h3>
              <img src={r.img} alt={r.title} loading="lazy" className="mt-6 h-auto w-full" />
            </div>
          ))}
        </div>
        <p className="mt-10 text-center text-[13px] text-muted-foreground">Based on real creator milestones where ccLeaf animations helped them beat the algorithm</p>
      </div>
    </section>
  );
}
export function Testimonials() {
  return (
    <section className="section-wrap">
      <div className="text-center">
        <p className="eyebrow font-display text-lime" style={{ fontSize: 18 }}>Real creators, real results</p>
        <h2 className="section-title mt-3" style={{ fontSize: "clamp(24px, 2.2vw, 30px)" }}>Editing that took hours, now takes <span className="text-lime">seconds</span></h2>
        <p className="mt-3 text-foreground/80">Here's what some of our 50,000+ creators say</p>
      </div>
      <div className="mt-10 grid gap-5 md:grid-cols-3 lg:-mx-[52px]">
        {testimonials.map((t) => (
          <article
            key={t.name}
            className="testimonial"
            style={{ padding: 26, borderRadius: 20, minHeight: 300, background: "#080808" }}
          >
            <div className="flex gap-1.5 text-success">
              {Array.from({ length: 5 }, (_, i) => <Star key={i} className="h-3.5 w-3.5 fill-current" />)}
            </div>
            <h3 className="mt-4 text-[20px] font-semibold leading-snug" style={{ fontFamily: "var(--font-sans)" }}>{t.title}</h3>
            <p className="mt-4 flex-1 text-[16px] leading-[1.7] text-muted-foreground">{t.text}</p>
            <div className="mt-7 flex items-center gap-3.5">
              {t.avatar
                ? <img src={t.avatar} alt={t.name} width={50} height={50} className="h-[50px] w-[50px] shrink-0 rounded-full object-cover" />
                : <span className="creator-avatar" style={{ width: 50, height: 50 }}>{t.name.slice(0, 2)}</span>}
              <div>
                <p className="flex items-center gap-1.5 text-[17px] font-medium">
                  {t.name}
                  <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 text-muted-foreground" fill="currentColor" aria-label="Verified"><path d="M12 2a10 10 0 100 20 10 10 0 000-20zm-1.2 14.4l-4-4 1.4-1.4 2.6 2.6 5.6-5.6 1.4 1.4-7 7z" /></svg>
                </p>
                <p className="mt-0.5 text-[15px] text-muted-foreground">{t.subs}</p>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="mt-10 flex items-center justify-center gap-3">
        <div className="flex gap-[3px]">
          {Array.from({ length: 5 }, (_, i) => (
            <span key={i} className="grid h-[25px] w-[25px] place-items-center" style={{ background: "#00b67a" }}>
              <Star className="h-4 w-4 fill-white text-white" />
            </span>
          ))}
        </div>
        <span className="text-[16px] font-medium">Excellent on Trustpilot</span>
      </div>
    </section>
  );
}
export function FinalCTA() {
  const decor = "pointer-events-none absolute hidden select-none lg:block";
  return (
    <section className="relative px-5 py-24" style={{ overflowX: "clip" }}>
      <div
        className="relative text-center"
        style={{
          maxWidth: 1299,
          marginInline: "auto",
          borderRadius: 50,
          border: "1px solid rgba(124, 92, 255, 0.35)",
          background:
            "radial-gradient(rgba(255,255,255,0.10) 1px, transparent 1px) 0 0 / 20px 20px, radial-gradient(120% 90% at 50% 100%, rgba(99,52,230,0.38) 0%, #160c33 55%, #07040f 100%)",
        }}
      >
        <img src={decorTopLeft} alt="" className={decor} style={{ left: "17%", top: 46, width: "14.7%", transform: "translate(-50%, -50%) rotate(12deg)" }} />
        <img src={decorTopRight} alt="" className={decor} style={{ right: "-3.9%", top: -40, width: "29%" }} />
        <img src={decorBottomLeft} alt="" className={decor} style={{ left: "-5%", bottom: -4, width: "28.8%" }} />
        <img src={decorBottomRight} alt="" className={decor} style={{ left: "95.1%", bottom: 98, width: "19.7%", transform: "translate(-50%, 50%) rotate(-10deg)" }} />

        <div className="relative px-6" style={{ paddingBlock: 108 }}>
          <p className="eyebrow font-display text-lime" style={{ fontSize: 15 }}>Join 50,000+ creators</p>
          <h2 className="mx-auto mt-4 max-w-3xl font-display text-4xl font-bold leading-tight">Your next upload deserves<br />better motion graphics</h2>
          <p className="mx-auto mt-1 max-w-[820px] text-foreground/85" style={{ fontSize: 15, letterSpacing: "-0.02em" }}>Join thousands of creators using ccLeaf to make better-looking videos starting with your next upload</p>
          <div className="mt-10 flex flex-wrap justify-center gap-x-20 gap-y-8">
            <div>
              <strong className="block font-display font-bold leading-none" style={{ fontSize: 49 }}>100%<span className="text-lime">+</span></strong>
              <p className="mt-0.5 text-muted-foreground" style={{ fontSize: 14 }}>Faster workflow</p>
            </div>
            <div>
              <strong className="block font-display font-bold leading-none" style={{ fontSize: 49 }}>1.5B<span className="text-lime">+</span></strong>
              <p className="mt-0.5 text-muted-foreground" style={{ fontSize: 14 }}>Total Views Generated</p>
            </div>
          </div>
          <Button asChild size="lg" className="btn-primary mt-9" style={{ height: 64, width: 340, maxWidth: "100%", borderRadius: 16, fontSize: 22, fontWeight: 700 }}>
            <Link to="/register">Try for free</Link>
          </Button>
        </div>
      </div>
    </section>
  );
}