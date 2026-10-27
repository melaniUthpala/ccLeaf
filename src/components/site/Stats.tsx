import { BadgeCheck } from "lucide-react";
import { stats } from "@/data/site";
import { creators } from "@/data/creators";

export function Stats() {
  const list = [...creators, ...creators];
  return (
    <section className="py-12">
      <div className="flex flex-wrap justify-center gap-x-6 gap-y-6 md:gap-x-[100px] md:gap-y-8">
        {stats.map((s) => (
          <div key={s.label} className="text-center">
            <div className="font-display text-[31px] font-bold leading-tight md:text-[54px]">
              <span style={{ background: "linear-gradient(180deg, #ffffff 25%, #b9a5ff 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>{s.value}</span>
              <span className="text-lime">+</span>
            </div>
            <div className="text-[13px] text-foreground/85 md:text-base">{s.label}</div>
          </div>
        ))}
      </div>
      <div className="marquee-mask mt-12 overflow-hidden">
        <div className="animate-marquee flex w-max gap-12">
          {list.map((c, i) => (
            <div key={i} className="flex items-center gap-3">
              <img src={c.avatar} alt={c.name} className="h-11 w-11 shrink-0 rounded-full object-cover" />
              <div>
                <div className="flex items-center gap-1 font-medium">{c.name} <BadgeCheck className="h-4 w-4 text-muted-foreground" /></div>
                {c.subs && <div className="text-sm text-muted-foreground">{c.subs}</div>}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}