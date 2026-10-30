import { useEffect, useRef, useState } from "react";
import { Check, Search, X } from "lucide-react";
import { LazyVideo } from "@/components/app/AnimationCard";
import { KindIcon } from "@/components/app/KindIcon";
import { useAppUi } from "@/components/app/ui-context";
import type { Animation } from "@/data/animations";
import { useCollectionItems, useUserCollections } from "@/lib/collections";

/** The "ADD TO COLLECTION" window (card "+" button and the 3-dot menu "Save to collection"). */
export function AddToCollectionDialog({ item, onClose }: { item: Animation | null; onClose: () => void }) {
  if (!item) return null;
  return <Dialog item={item} onClose={onClose} />;
}

function Dialog({ item, onClose }: { item: Animation; onClose: () => void }) {
  const { names, add } = useUserCollections();
  const { has, toggle, idsOf } = useCollectionItems();
  const { notify } = useAppUi();
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [selected, setSelected] = useState<string[]>(() => names.filter((n) => has(n, item.id)));
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const needle = search.trim().toLowerCase();
  const shown = names.filter((n) => n.toLowerCase().includes(needle));
  const flip = (name: string) => setSelected((s) => (s.includes(name) ? s.filter((x) => x !== name) : [...s, name]));

  const create = () => {
    const v = search.trim();
    if (!v) {
      setError("Type a name in the box first, then press Create.");
      input.current?.focus();
      return;
    }
    const existing = names.find((n) => n.toLowerCase() === v.toLowerCase());
    const name = existing ?? v;
    if (!existing) add(name);
    setSelected((s) => (s.includes(name) ? s : [...s, name]));
    setSearch("");
    setError("");
  };

  const save = () => {
    let changed = 0;
    const all = Array.from(new Set([...names, ...selected]));
    for (const name of all) {
      if (selected.includes(name) !== has(name, item.id)) {
        toggle(name, item.id);
        changed += 1;
      }
    }
    notify(changed ? `Saved to ${selected.length} ${selected.length === 1 ? "collection" : "collections"}.` : "Nothing changed.");
    onClose();
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Add to collection">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-md" onClick={onClose} />
      <div className="relative w-[min(678px,100%)] rounded-[26px] border border-[#222328] bg-[#0a0a0c] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:p-7">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-5 top-5 grid h-7 w-7 place-items-center text-[#8b8e9b] hover:text-white">
          <X className="h-4 w-4" />
        </button>
        <h2 className="mt-1 text-center font-display text-[clamp(20px,2.2vw,26px)] font-extrabold uppercase tracking-[-0.01em] text-white">Add to collection</h2>

        <div className="mt-7 flex items-center gap-3">
          <div className="thumb-pattern relative aspect-video w-[99px] shrink-0 overflow-hidden rounded-lg">{item.video && <LazyVideo src={item.video} />}</div>
          <KindIcon kind={item.kind} className="h-4 w-4 shrink-0" />
          <p className="min-w-0 truncate text-[15px] font-medium text-white">{item.title}</p>
        </div>

        <label className="mt-5 flex h-[42px] items-center gap-3 rounded-full border border-[#26272c] bg-[#101012] px-4 focus-within:border-[#3a3b44]">
          <Search className="h-[18px] w-[18px] text-[#8b8e9b]" aria-hidden="true" />
          <input
            ref={input}
            value={search}
            maxLength={40}
            onChange={(e) => {
              setSearch(e.target.value);
              setError("");
            }}
            onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), shown.length === 0 ? create() : undefined)}
            placeholder="Search collections"
            aria-label="Search collections"
            className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-[#5c5e66]"
          />
        </label>
        {error && <p className="mt-2 px-2 text-[13px] text-[#ff6b8a]">{error}</p>}

        <ul className="app-scroll mt-3 max-h-[150px] min-h-[8px] overflow-y-auto">
          {shown.map((name) => {
            const on = selected.includes(name);
            return (
              <li key={name}>
                <button type="button" onClick={() => flip(name)} aria-pressed={on} className="flex w-full items-center gap-3 rounded-xl px-3 py-2 text-left text-[15px] text-[#c9cad1] hover:bg-white/[0.05] hover:text-white">
                  <span className={`grid h-[18px] w-[18px] shrink-0 place-items-center rounded-md border ${on ? "border-[#a6ff00] bg-[#a6ff00] text-black" : "border-[#3a3b42]"}`}>{on && <Check className="h-3 w-3" strokeWidth={3} />}</span>
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  <span className="text-[12px] text-[#6b6e78]">{idsOf(name).length}</span>
                </button>
              </li>
            );
          })}
        </ul>
        {names.length > 0 && shown.length === 0 && <p className="px-3 py-1 text-[13px] text-[#8b8e9b]">No collection with that name. Press Create to make it.</p>}

        <div className="mt-4 flex items-center justify-between gap-3">
          <button type="button" onClick={create} className="h-[34px] rounded-full bg-white px-6 text-[14px] font-bold text-black hover:bg-[#e6e6ea]">
            Create
          </button>
          <div className="flex items-center gap-3">
            <button type="button" onClick={onClose} className="h-[34px] rounded-full bg-[#1d1d20] px-6 text-[14px] font-medium text-[#9a9ca6] hover:text-white">
              Cancel
            </button>
            <button type="button" onClick={save} className="h-[34px] rounded-full bg-white px-6 text-[14px] font-bold text-black hover:bg-[#e6e6ea]">
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
