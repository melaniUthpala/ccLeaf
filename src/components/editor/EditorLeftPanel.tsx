import { useMemo, useState } from "react";
import { Link } from "@tanstack/react-router";
import { ArrowRight, Globe, Info, Link2, Plus, Search, Trash2, X, Archive } from "lucide-react";
import { LazyVideo } from "@/components/app/AnimationCard";
import { Dropdown, type DropdownOption } from "@/components/app/Dropdown";
import { KindIcon } from "@/components/app/KindIcon";
import { useAppUi } from "@/components/app/ui-context";
import { allAnimations, type Animation } from "@/data/animations";
import { useCollectionItems, useUserCollections } from "@/lib/collections";

export type PanelId = "explore" | "variants" | "presets";

type FilterValue = "all" | "play" | "star" | "bolt" | "new";
const filterOptions: DropdownOption<FilterValue>[] = [
  { value: "all", label: "All types" },
  { value: "play", label: "Play (green)" },
  { value: "star", label: "Sparkle (cyan)" },
  { value: "bolt", label: "Bolt (pink)" },
  { value: "new", label: "New only" },
];

function ExploreAllButton() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 flex justify-center bg-gradient-to-t from-[#08080a] via-[#08080a]/80 to-transparent px-4 pb-4 pt-12">
      <Link to="/app/animations" className="pointer-events-auto flex h-[50px] items-center gap-3 rounded-full border border-[#3a2aa0]/70 bg-[#1d1160] px-8 font-display text-[18px] font-bold text-[#a99bff] shadow-[0_0_24px_rgba(91,61,245,0.35)] transition-[filter] hover:brightness-125">
        Explore All <ArrowRight className="h-5 w-5" />
      </Link>
    </div>
  );
}

function MiniCard({ item, current, highlight = false }: { item: Animation; current?: boolean; highlight?: boolean }) {
  return (
    <Link
      to="/app/animation/$id"
      params={{ id: item.id }}
      aria-current={current ? "page" : undefined}
      className={`block rounded-2xl p-[3px] transition-colors ${highlight ? "bg-gradient-to-b from-[#c13bd0] to-[#7a3ab8]" : current ? "ring-1 ring-[#6d5cff]" : "hover:bg-white/[0.04]"}`}
    >
      <div className="thumb-pattern relative aspect-video overflow-hidden rounded-xl">
        {item.video && <LazyVideo src={item.video} />}
        {item.isNew && <span className="absolute left-[6px] top-[6px] z-10 rounded-[5px] bg-[#a6ff00] px-1.5 py-[3px] text-[11px] font-extrabold leading-[12px] text-black">NEW</span>}
      </div>
      <div className="mt-3 flex h-6 items-center justify-center gap-2 px-1 pb-1">
        <KindIcon kind={item.kind} className="h-4 w-4 shrink-0" />
        <span className="truncate text-[16px] font-medium text-white">{item.title}</span>
      </div>
    </Link>
  );
}

function Title({ children }: { children: string }) {
  return <h2 className="font-display text-[17px] font-bold text-white">{children}</h2>;
}

/* ------------------------------------------------ Explore Animations */
function Explore({ currentId }: { currentId: string }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<FilterValue>("all");
  const list = useMemo(() => {
    const needle = search.trim().toLowerCase();
    return allAnimations
      .filter((a) => (!needle || a.title.toLowerCase().includes(needle)) && (filter === "all" || (filter === "new" ? a.isNew : a.kind === filter)))
      .slice(0, 60);
  }, [search, filter]);

  return (
    <>
      <Title>Explore Animations</Title>
      <div className="mt-4 flex items-center gap-3">
        <label className="flex h-[40px] min-w-0 flex-1 items-center gap-3 rounded-full bg-[#121214] px-4 focus-within:ring-1 focus-within:ring-[#3a3b44]">
          <Search className="h-[18px] w-[18px] shrink-0 text-[#8b8e9b]" aria-hidden="true" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search animations" className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-[#4f5058]" />
        </label>
        <Dropdown label="Filter" options={filterOptions} value={filter} onChange={setFilter} triggerClassName="text-[14px]! font-medium! text-[#b8bac4]!" />
      </div>
      <div className="app-scroll relative mt-3 min-h-0 flex-1 overflow-y-auto pb-24 pr-1">
        {list.length === 0 ? <p className="py-10 text-center text-[14px] text-[#8b8e9b]">No animations found.</p> : <div className="flex flex-col gap-4">{list.map((a) => <MiniCard key={a.id} item={a} current={a.id === currentId} />)}</div>}
      </div>
      <ExploreAllButton />
    </>
  );
}

/* ------------------------------------------------ Variants */
function Variants({ item }: { item: Animation }) {
  const [tab, setTab] = useState<"community" | "saved">("community");
  const [search, setSearch] = useState("");
  const { names } = useUserCollections();
  const { idsOf } = useCollectionItems();

  const community = useMemo(() => [item, ...allAnimations.filter((a) => a.id !== item.id && a.kind === item.kind).slice(0, 9)], [item]);
  const saved = useMemo(() => {
    const ids = new Set(names.flatMap((n) => idsOf(n)));
    return allAnimations.filter((a) => ids.has(a.id));
  }, [names, idsOf]);
  const base = tab === "community" ? community : saved;
  const needle = search.trim().toLowerCase();
  const list = base.filter((a) => !needle || a.title.toLowerCase().includes(needle));

  return (
    <>
      <Title>Variants</Title>
      <div className="mt-4 inline-flex w-fit gap-1 rounded-full bg-[#121214] p-1" role="tablist">
        {([["community", "Community", Globe], ["saved", "Saved", Archive]] as const).map(([id, label, Icon]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex h-[40px] items-center gap-2 rounded-full px-5 text-[16px] font-medium ${tab === id ? "bg-white text-black" : "text-[#b8bac4] hover:text-white"}`}>
            <Icon className="h-4 w-4" /> {label}
          </button>
        ))}
      </div>
      <label className="mt-4 flex h-[40px] items-center gap-3 rounded-full bg-[#121214] px-4 focus-within:ring-1 focus-within:ring-[#3a3b44]">
        <Search className="h-[18px] w-[18px] text-[#8b8e9b]" aria-hidden="true" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search variants" className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-[#4f5058]" />
      </label>
      <div className="app-scroll relative mt-4 min-h-0 flex-1 overflow-y-auto pb-24 pr-1">
        {list.length === 0 ? (
          <p className="py-10 text-center text-[14px] text-[#8b8e9b]">{tab === "saved" ? "No saved variants yet. Use + on an animation to save it to a collection." : "No variants found."}</p>
        ) : (
          <div className="flex flex-col gap-4">{list.map((a) => <MiniCard key={a.id} item={a} highlight={a.id === item.id} />)}</div>
        )}
      </div>
      <ExploreAllButton />
    </>
  );
}

/* ------------------------------------------------ Presets */
function Presets({ item }: { item: Animation }) {
  const { notify } = useAppUi();
  const soon = () => notify("Presets are moving to Collections. Use + on an animation to save it.");
  const pill = "grid h-[50px] place-items-center rounded-full bg-[#16161a] text-[#b8bac4] hover:text-white";
  return (
    <>
      <Title>Your Presets</Title>
      <p className="mt-2 flex items-center gap-2 text-[14px] text-[#9a9ca6]">
        <span className="grid h-[18px] w-[18px] place-items-center rounded-full bg-[#ff2d9b] text-white"><Plus className="h-3 w-3" strokeWidth={3} /></span> 0/0 presets
      </p>
      <p className="mt-5 text-[14px] leading-snug text-[#c9cad1]">0 Presets for {item.title}</p>
      <div className="mt-4 flex gap-3 rounded-2xl border border-[#5a1245] bg-[#2a0a24] p-4 text-[14px] leading-snug text-[#d9a8c9]">
        <Info className="mt-0.5 h-[18px] w-[18px] shrink-0 text-[#ff4d9d]" />
        <p>Presets are moving to Collections! Save yours as variants before they&apos;re removed on November 1.</p>
      </div>
      <div className="mt-auto flex items-center gap-2 pt-6">
        <button type="button" disabled className={`${pill} cursor-not-allowed px-5 text-[15px] font-medium leading-tight opacity-60`}>
          Apply<br />Preset
        </button>
        <button type="button" onClick={soon} className={`${pill} flex-1 gap-2 px-4 text-[15px] font-medium leading-tight`}>
          <span className="flex items-center gap-2"><Plus className="h-3 w-3" /> New<br />Preset</span>
        </button>
        <button type="button" onClick={soon} aria-label="Copy preset link" className={`${pill} w-[50px]`}>
          <Link2 className="h-[18px] w-[18px]" />
        </button>
        <button type="button" onClick={soon} aria-label="Delete preset" className={`${pill} w-[50px]`}>
          <Trash2 className="h-[18px] w-[18px]" />
        </button>
      </div>
    </>
  );
}

/** Left card of the editor: shows the panel picked on the icon rail. */
export function EditorLeftPanel({ panel, item, onClose }: { panel: PanelId; item: Animation; onClose: () => void }) {
  return (
    <aside className="relative flex min-h-[420px] min-w-0 flex-col overflow-hidden rounded-[28px] border border-[#1d1d20] bg-[#08080a] p-5 lg:h-full lg:min-h-0" aria-label="Side panel">
      <button type="button" onClick={onClose} aria-label="Close panel" className="absolute right-5 top-5 z-10 grid h-6 w-6 place-items-center text-[#8b8e9b] hover:text-white">
        <X className="h-4 w-4" />
      </button>
      {panel === "explore" && <Explore currentId={item.id} />}
      {panel === "variants" && <Variants item={item} />}
      {panel === "presets" && <Presets item={item} />}
    </aside>
  );
}
