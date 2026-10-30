import { useEffect, useRef, useState, type FormEvent } from "react";
import { Archive, Pin, Plus, Search, Trash2, X } from "lucide-react";
import { AnimationGrid } from "@/components/app/AnimationGrid";
import { Dropdown, type DropdownOption } from "@/components/app/Dropdown";
import { useAppUi } from "@/components/app/ui-context";
import { getAnimation } from "@/data/animations";
import { useCollectionItems, useUserCollections } from "@/lib/collections";
import { usePins } from "@/lib/pins";
import emptyState from "@/assets/app/empty-state.webp";

type View = "all" | "pinned";
const viewOptions: DropdownOption<View>[] = [
  { value: "all", label: "All" },
  { value: "pinned", label: "Pinned" },
];

const cardShell = "rounded-[24px] bg-[#0f0f12] p-[10px]";
const artBox = "relative grid h-[138px] place-items-center rounded-2xl bg-[#17171b]";

function CreateDialog({ existing, onCreate, onClose }: { existing: string[]; onCreate: (name: string) => void; onClose: () => void }) {
  const [name, setName] = useState("");
  const [error, setError] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    input.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = name.trim();
    if (!v) return setError("Give your collection a name.");
    if (existing.some((n) => n.toLowerCase() === v.toLowerCase())) return setError("You already have a collection with that name.");
    onCreate(v);
  };

  return (
    <div className="fixed inset-0 z-[70] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label="Create new collection">
      <div className="absolute inset-0 bg-black/75" onClick={onClose} />
      <form onSubmit={submit} className="relative w-[min(420px,100%)] rounded-[22px] border border-[#26272c] bg-[#0b0b0e] p-6 shadow-[0_30px_80px_rgba(0,0,0,0.8)]">
        <h2 className="font-display text-[20px] font-bold text-white">Create new collection</h2>
        <p className="mt-1 text-[13px] text-[#8b8e9b]">Collections keep your favourite animations in one place.</p>
        <input
          ref={input}
          value={name}
          maxLength={40}
          onChange={(e) => {
            setName(e.target.value);
            setError("");
          }}
          placeholder="Collection name"
          aria-label="Collection name"
          className="mt-5 h-11 w-full rounded-xl border border-[#26272c] bg-[#121216] px-4 text-[15px] text-white outline-none placeholder:text-[#5c5e66] focus:border-[#4a4b55]"
        />
        {error && <p className="mt-2 text-[13px] text-[#ff6b8a]">{error}</p>}
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onClose} className="h-10 rounded-xl px-4 text-[14px] text-[#b8bac4] hover:text-white">
            Cancel
          </button>
          <button type="submit" className="h-10 rounded-xl px-5 text-[14px] font-bold text-white" style={{ background: "linear-gradient(180deg,#ff4fc8,#ff1fa8)" }}>
            Create
          </button>
        </div>
      </form>
    </div>
  );
}

/** Opens when you click a collection: shows the animations inside it. */
function CollectionDialog({ name, onClose }: { name: string; onClose: () => void }) {
  const { idsOf } = useCollectionItems();
  const items = idsOf(name).flatMap((id) => getAnimation(id) ?? []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div className="fixed inset-0 z-[65] grid place-items-center p-4" role="dialog" aria-modal="true" aria-label={name}>
      <div className="absolute inset-0 bg-black/80" onClick={onClose} />
      <div className="app-scroll relative max-h-[88dvh] w-[min(1000px,100%)] overflow-y-auto rounded-[22px] border border-[#26272c] bg-[#0b0b0e] p-5 shadow-[0_30px_80px_rgba(0,0,0,0.8)] sm:p-6">
        <button type="button" onClick={onClose} aria-label="Close" className="absolute right-4 top-4 grid h-8 w-8 place-items-center rounded-full bg-white/10 text-white hover:bg-white/20">
          <X className="h-4 w-4" />
        </button>
        <h2 className="pr-10 font-display text-[22px] font-bold text-white">{name}</h2>
        <p className="mt-1 text-[13px] text-[#8b8e9b]">{items.length} {items.length === 1 ? "animation" : "animations"}</p>
        {items.length === 0 ? (
          <p className="py-16 text-center text-[14px] text-[#8b8e9b]">Nothing here yet. Hover an animation and press the + button to add it.</p>
        ) : (
          <AnimationGrid items={items} className="mt-4" />
        )}
      </div>
    </div>
  );
}

export function CollectionsPage() {
  const { names, add, remove } = useUserCollections();
  const { isPinned, toggle: togglePin } = usePins();
  const { notify } = useAppUi();
  const [search, setSearch] = useState("");
  const [view, setView] = useState<View>("all");
  const [creating, setCreating] = useState(false);
  const [openName, setOpenName] = useState<string | null>(null);
  const { idsOf, clear } = useCollectionItems();

  const needle = search.trim().toLowerCase();
  const shown = names.filter((n) => n.toLowerCase().includes(needle) && (view === "all" || isPinned(n)));

  const handleDelete = (name: string) => {
    if (isPinned(name)) togglePin(name);
    remove(name);
    clear(name);
    if (openName === name) setOpenName(null);
    notify(`Deleted "${name}".`);
  };

  return (
    <div className="pb-16">
      {/* ---------- banner ---------- */}
      <section
        className="relative m-4 grid min-h-[299px] place-items-center overflow-hidden rounded-[22px] border border-[#1d1422] px-4 py-10 text-center"
        style={{
          background:
            "radial-gradient(rgba(255,80,200,0.2) 1px, transparent 1px) 0 0 / 8px 8px, radial-gradient(55% 90% at 38% 50%, rgba(150,20,140,0.42) 0%, transparent 70%), #0a080d",
        }}
      >
        <div>
          <span className="inline-block -skew-x-6 rounded-lg px-4 py-[5px] font-display text-[13px] font-bold italic text-white" style={{ background: "linear-gradient(90deg,#ff3dbb,#ff1fa8)", boxShadow: "0 0 16px rgba(255,31,168,0.4)" }}>
            COLLECTIONS
          </span>
          <h1
            className="mt-4 font-display text-[clamp(30px,3.5vw,46px)] font-extrabold uppercase leading-[1.1] tracking-[-0.02em]"
            style={{ backgroundImage: "linear-gradient(180deg,#ffffff 20%,#85858f 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            My collections
          </h1>
          <p className="mt-4 text-[13px] text-[#8b8e9b]">Your motion library in one place</p>
        </div>
      </section>

      <div className="mx-auto w-full max-w-[1260px] px-[clamp(14px,4vw,52px)]">
        {/* ---------- search + view ---------- */}
        <div className="mt-[26px] flex flex-wrap items-center justify-between gap-4">
          <label className="flex h-[42px] w-[min(352px,100%)] items-center gap-3 rounded-full border border-[#1c1c20] bg-[#0d0d10] px-4 focus-within:border-[#34353d]">
            <Search className="h-[18px] w-[18px] text-[#8b8e9b]" aria-hidden="true" />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search collections" className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-[#5c5e66]" />
          </label>
          <Dropdown
            label={viewOptions.find((o) => o.value === view)?.label ?? "All"}
            options={viewOptions}
            value={view}
            onChange={setView}
            icon={<Archive className="h-[18px] w-[18px]" />}
            triggerClassName="h-9 rounded-full border border-[#2a2b31] bg-[#1c1c20] px-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]"
          />
        </div>

        {/* ---------- grid ---------- */}
        <div className="mt-4 grid gap-x-[15px] gap-y-[18px]" style={{ gridTemplateColumns: "repeat(auto-fill, minmax(min(100%, 300px), 1fr))" }}>
          {view === "all" && !needle && (
            <button type="button" onClick={() => setCreating(true)} className={`${cardShell} group text-left transition-colors hover:bg-[#141418]`}>
              <div className={artBox}>
                <img src={emptyState} alt="" draggable={false} className="w-[142px] select-none" />
              </div>
              <div className="flex items-center gap-3 px-[6px] pb-[6px] pt-4">
                <span className="grid h-[35px] w-[35px] place-items-center rounded-full border border-[#2a2a30] bg-[#1e1e23] text-[#c9cad1] transition-colors group-hover:bg-[#26262c]">
                  <Plus className="h-[18px] w-[18px]" />
                </span>
                <span className="text-[17px] text-[#c9cad1]">Create new collection</span>
              </div>
            </button>
          )}

          {shown.map((name) => {
            const pinned = isPinned(name);
            return (
              <article key={name} className={`${cardShell} group`}>
                <div className={`${artBox} cursor-pointer`} onClick={() => setOpenName(name)}>
                  <img src={emptyState} alt="" draggable={false} className="w-[142px] select-none opacity-80" />
                  <div className="absolute right-3 top-3 flex gap-2 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 max-md:opacity-100">
                    <button
                      type="button"
                      aria-label={pinned ? `Unpin ${name}` : `Pin ${name}`}
                      aria-pressed={pinned}
                      onClick={(e) => {
                        e.stopPropagation();
                        togglePin(name);
                      }}
                      className="grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white hover:bg-black/80"
                    >
                      <Pin className={`h-[15px] w-[15px] ${pinned ? "fill-[#a6ff00] text-[#a6ff00]" : ""}`} />
                    </button>
                    <button type="button" aria-label={`Delete ${name}`} onClick={(e) => { e.stopPropagation(); handleDelete(name); }} className="grid h-8 w-8 place-items-center rounded-full bg-black/55 text-white hover:bg-black/80">
                      <Trash2 className="h-[15px] w-[15px]" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center justify-between gap-3 px-[6px] pb-[6px] pt-4">
                  <button type="button" onClick={() => setOpenName(name)} className="min-w-0 truncate text-left text-[17px] text-[#c9cad1] hover:text-white">{name}</button>
                  <span className="flex shrink-0 items-center gap-2 text-[15px] italic text-[#9a9ca6]">
                    <Archive className="h-4 w-4" /> {idsOf(name).length}
                  </span>
                </div>
              </article>
            );
          })}
        </div>

        {names.length > 0 && shown.length === 0 && <p className="py-16 text-center text-[14px] text-[#8b8e9b]">No collections match.</p>}
      </div>

      {openName && names.includes(openName) && <CollectionDialog name={openName} onClose={() => setOpenName(null)} />}

      {creating && (
        <CreateDialog
          existing={names}
          onClose={() => setCreating(false)}
          onCreate={(n) => {
            add(n);
            setCreating(false);
            notify(`Created "${n}". Hover it to pin it to the sidebar.`);
          }}
        />
      )}
    </div>
  );
}
