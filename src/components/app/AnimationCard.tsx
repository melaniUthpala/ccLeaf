import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Ellipsis, Heart, Plus } from "lucide-react";
import { KindIcon } from "@/components/app/KindIcon";
import { useAppUi } from "@/components/app/ui-context";
import type { Animation } from "@/data/animations";
import { useFavs } from "@/lib/favs";

/** Plays the preview only while the card is on screen (saves data and CPU). */
export function LazyVideo({ src, className = "h-full w-full object-cover" }: { src: string; className?: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { rootMargin: "300px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={box} className="absolute inset-0">
      {visible && !failed && <video src={src} autoPlay loop muted playsInline preload="metadata" onError={() => setFailed(true)} className={className} />}
    </div>
  );
}

const roundAction =
  "grid h-7 w-7 place-items-center rounded-full bg-black/55 text-white backdrop-blur-sm transition-colors hover:bg-black/80";

/** One animation: video thumbnail, title with type icon, hover actions. Click opens the editor page. */
export function AnimationCard({ item }: { item: Animation }) {
  const { openAddToCollection } = useAppUi();
  const { isFav, toggle } = useFavs();
  const fav = isFav(item.id);
  const [menu, setMenu] = useState(false);
  const menuBox = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!menu) return;
    const onDown = (e: MouseEvent) => menuBox.current && !menuBox.current.contains(e.target as Node) && setMenu(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenu(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [menu]);

  return (
    <article className="group relative rounded-[18px] border-2 border-transparent p-2 transition-colors hover:border-[#2f6bff] hover:bg-[#0c0e14] focus-within:border-[#2f6bff] focus-within:bg-[#0c0e14]">
      <Link to="/app/animation/$id" params={{ id: item.id }} className="block w-full text-left outline-none" aria-label={`Open ${item.title}`}>
        <div className="thumb-pattern relative aspect-video overflow-hidden rounded-xl">
          {item.video && <LazyVideo src={item.video} />}
          {item.isNew && (
            <span className="absolute left-[6px] top-[6px] z-10 rounded-[5px] bg-[#a6ff00] px-1.5 py-[3px] text-[11px] font-extrabold leading-[12px] text-black">NEW</span>
          )}
        </div>
        <div className="mt-3 flex h-5 items-center justify-center gap-2 px-1">
          <KindIcon kind={item.kind} className="h-4 w-4 shrink-0" />
          <span className="truncate text-[15.5px] font-medium text-white">{item.title}</span>
        </div>
      </Link>

      <div className={`absolute right-4 top-4 z-20 flex flex-col gap-2 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100 ${menu ? "opacity-100" : "opacity-0"}`}>
        <button type="button" aria-label={fav ? "Remove from favourites" : "Add to favourites"} aria-pressed={fav} onClick={() => toggle(item.id)} className={roundAction}>
          <Heart className={`h-[14px] w-[14px] ${fav ? "fill-[#ff4d8d] text-[#ff4d8d]" : ""}`} />
        </button>
        <button type="button" aria-label="Save to collection" onClick={() => openAddToCollection(item)} className={roundAction}>
          <Plus className="h-[15px] w-[15px]" />
        </button>
        <div ref={menuBox} className="relative">
          <button type="button" aria-label="More options" aria-expanded={menu} aria-haspopup="menu" onClick={() => setMenu((m) => !m)} className={roundAction}>
            <Ellipsis className="h-[15px] w-[15px]" />
          </button>
          {menu && (
            <div role="menu" className="absolute right-0 top-[calc(100%+8px)] z-30 w-[207px] rounded-2xl border border-[#26272c] bg-black p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
              <button
                type="button"
                role="menuitem"
                onClick={() => {
                  setMenu(false);
                  openAddToCollection(item);
                }}
                className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[15px] text-white hover:bg-white/[0.07]"
              >
                <Plus className="h-[18px] w-[18px]" /> Save to collection
              </button>
              <Link to="/app/animation/$id" params={{ id: item.id }} role="menuitem" className="flex h-10 w-full items-center gap-3 rounded-xl px-3 text-left text-[15px] text-white hover:bg-white/[0.07]">
                <ArrowLeft className="h-[18px] w-[18px]" /> Go to original
              </Link>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
