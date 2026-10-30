import { AnimationCard } from "@/components/app/AnimationCard";
import type { Animation } from "@/data/animations";

/** 3 columns on a normal desktop panel (cards are at least 300px wide). */
export function AnimationGrid({ items, className = "" }: { items: Animation[]; className?: string }) {
  return (
    <div className={`grid gap-x-[15px] gap-y-[22px] ${className}`} style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
      {items.map((item) => (
        <AnimationCard key={item.id} item={item} />
      ))}
    </div>
  );
}
