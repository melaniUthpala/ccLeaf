import { useEffect, useState, type CSSProperties, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Logo } from "@/components/site/Logo";
import hero1 from "@/assets/app/hero-1.webp";
import hero2 from "@/assets/app/hero-2.webp";
import hero3 from "@/assets/app/hero-3.webp";

const slides = [hero1, hero2, hero3];

/* faint perspective "room" lines behind the hero (built once) */
const GRID_PATH = (() => {
  const outer = { x1: 0, y1: 0, x2: 1200, y2: 700 };
  const inner = { x1: 350, y1: 140, x2: 850, y2: 430 };
  const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
  const d: string[] = [];
  [0, 0.14, 0.3, 0.48, 0.68, 0.88, 1].forEach((t) => {
    const x1 = lerp(outer.x1, inner.x1, t), y1 = lerp(outer.y1, inner.y1, t);
    const x2 = lerp(outer.x2, inner.x2, t), y2 = lerp(outer.y2, inner.y2, t);
    d.push(`M${x1} ${y1}H${x2}V${y2}H${x1}Z`);
  });
  // corners
  d.push(`M0 0L${inner.x1} ${inner.y1}M1200 0L${inner.x2} ${inner.y1}M0 700L${inner.x1} ${inner.y2}M1200 700L${inner.x2} ${inner.y2}`);
  // lines on the back wall and floor
  for (let i = 1; i < 6; i++) {
    const x = lerp(inner.x1, inner.x2, i / 6);
    const ox = lerp(0, 1200, i / 6);
    d.push(`M${x} ${inner.y1}V${inner.y2}M${x} ${inner.y2}L${ox} 700M${x} ${inner.y1}L${ox} 0`);
  }
  return d.join("");
})();

type Slot = "center" | "right" | "left";
const slotStyle: Record<Slot, CSSProperties> = {
  center: { transform: "translateX(0) scale(1) rotate(0deg)", zIndex: 3 },
  right: { transform: "translateX(188px) translateY(4px) scale(0.86) rotate(3deg)", zIndex: 2 },
  left: { transform: "translateX(-188px) translateY(4px) scale(0.86) rotate(-3deg)", zIndex: 2 },
};

export function ForYouHero() {
  const navigate = useNavigate();
  const [active, setActive] = useState(1); // image 2 (YouTube card) starts in the middle
  const [paused, setPaused] = useState(false);
  const [query, setQuery] = useState("");

  useEffect(() => {
    if (paused) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setActive((a) => (a + 1) % slides.length), 3800);
    return () => clearInterval(id);
  }, [paused]);

  const slotOf = (i: number): Slot => (["center", "right", "left"] as const)[(i - active + slides.length) % slides.length];

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate({ to: "/app/animations", search: q ? { q } : {} });
  };

  return (
    <section className="relative isolate overflow-hidden px-4 pb-[108px] pt-[88px] text-center">
      <svg
        aria-hidden="true"
        viewBox="0 0 1200 700"
        preserveAspectRatio="xMidYMin slice"
        className="pointer-events-none absolute inset-0 -z-10 h-full w-full"
        style={{ maskImage: "linear-gradient(to bottom, black 55%, transparent 100%)", WebkitMaskImage: "linear-gradient(to bottom, black 55%, transparent 100%)" }}
      >
        <path d={GRID_PATH} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
      </svg>

      <span
        className="inline-block -skew-x-6 rounded-lg px-4 py-[5px] font-display text-[13px] font-bold italic text-white"
        style={{ background: "linear-gradient(90deg,#5b45ff,#7c5cff)", boxShadow: "0 0 18px rgba(110,80,255,0.45)" }}
      >
        Built by real designers
      </span>

      <h1
        className="mt-3 font-display text-[clamp(28px,3vw,38px)] font-extrabold uppercase leading-[1.1] tracking-[-0.02em]"
        style={{ backgroundImage: "linear-gradient(180deg,#ffffff 20%,#85858f 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
      >
        Start creating
      </h1>

      {/* 3-card carousel */}
      <div
        className="relative mx-auto mt-5 h-[160px] w-full max-w-[640px] max-sm:origin-top max-sm:scale-[0.8]"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
      >
        {slides.map((src, i) => {
          const slot = slotOf(i);
          return (
            <button
              key={src}
              type="button"
              tabIndex={slot === "center" ? -1 : 0}
              aria-label={slot === "center" ? undefined : "Show this preview"}
              onClick={() => setActive(i)}
              className="absolute left-1/2 top-0 -ml-[133px] block h-[150px] w-[266px] overflow-hidden rounded-[14px] border-2 border-[#9a9aa3] bg-black transition-transform duration-[600ms] ease-out"
              style={{ ...slotStyle[slot], boxShadow: "0 5px 0 #4a4a52, 0 16px 28px rgba(0,0,0,0.6)", cursor: slot === "center" ? "default" : "pointer" }}
            >
              <img src={src} alt="" draggable={false} className="h-full w-full select-none object-cover" />
            </button>
          );
        })}
      </div>

      <form onSubmit={submit} role="search" className="mx-auto mt-6 flex h-[54px] w-[min(876px,100%)] items-center gap-4 rounded-[28px] bg-[#15151b] px-5 transition-shadow focus-within:shadow-[0_0_0_1px_#3a3b44]">
        <Logo className="h-[22px] w-auto shrink-0 text-[#6b6e78]" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search motion graphics"
          aria-label="Search motion graphics"
          className="min-w-0 flex-1 bg-transparent text-[17px] text-white outline-none placeholder:text-[#8b8e9b]"
        />
      </form>
    </section>
  );
}
