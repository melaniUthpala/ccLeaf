import { useEffect } from "react";
import { X } from "lucide-react";
import { KindIcon } from "@/components/app/KindIcon";
import { LazyVideo } from "@/components/app/AnimationCard";
import { useAppUi } from "@/components/app/ui-context";
import type { Animation } from "@/data/animations";

/** Demo preview popup. Real customise / export comes in phase 2. */
export function PreviewModal({ item, onClose }: { item: Animation | null; onClose: () => void }) {
  const { notify } = useAppUi();

  useEffect(() => {
    if (!item) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={item.title}>
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div className="relative w-[min(880px,100%)] overflow-hidden rounded-[22px] border border-[#26272c] bg-[#0b0b0e] shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
        <button type="button" onClick={onClose} aria-label="Close preview" className="absolute right-3 top-3 z-20 grid h-8 w-8 place-items-center rounded-full bg-black/60 text-white hover:bg-black/85">
          <X className="h-4 w-4" />
        </button>
        <div className="thumb-pattern relative aspect-video w-full">{item.video && <LazyVideo src={item.video} />}</div>
        <div className="flex flex-wrap items-center justify-between gap-3 px-5 py-4">
          <div className="flex min-w-0 items-center gap-2">
            <KindIcon kind={item.kind} className="h-[18px] w-[18px] shrink-0" />
            <h2 className="truncate font-display text-[18px] font-bold text-white">{item.title}</h2>
            {item.isNew && <span className="rounded-[5px] bg-[#a6ff00] px-1.5 py-[3px] text-[11px] font-extrabold leading-[12px] text-black">NEW</span>}
          </div>
          <button
            type="button"
            onClick={() => notify("Customising and exporting comes in phase 2 of this demo.")}
            className="h-10 rounded-xl px-5 text-[14px] font-bold text-white"
            style={{ background: "linear-gradient(180deg,#6d4aff,#4f33e0)" }}
          >
            Customise
          </button>
        </div>
      </div>
    </div>
  );
}
