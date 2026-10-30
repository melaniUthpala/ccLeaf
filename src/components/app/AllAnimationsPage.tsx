import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "@tanstack/react-router";
import { Bell, Crown, Gamepad2, Sparkles, Trophy, type LucideIcon } from "lucide-react";
import { AnimationGrid } from "@/components/app/AnimationGrid";
import { Dropdown, type DropdownOption } from "@/components/app/Dropdown";
import { MotionIcon } from "@/components/app/icons";
import { ShowMoreButton } from "@/components/app/ShowMoreButton";
import { Logo } from "@/components/site/Logo";
import { allAnimations, categoryIds, categoryOf, type CategoryId } from "@/data/animations";

const tabs: { id: CategoryId; label: string; icon: LucideIcon; color: string; fill?: boolean }[] = [
  { id: "reminders", label: "Reminders", icon: Bell, color: "#ff4d4d", fill: true },
  { id: "gaming", label: "Gaming", icon: Gamepad2, color: "#22d3ee", fill: true },
  { id: "challenges", label: "Challenges", icon: Trophy, color: "#ff5ec4", fill: true },
  { id: "insights", label: "Insights", icon: Crown, color: "#a6ff00", fill: true },
  { id: "basics", label: "Basics", icon: Sparkles, color: "#ffd23f", fill: true },
];

type FilterValue = "all" | "play" | "star" | "bolt" | "new";
const filterOptions: DropdownOption<FilterValue>[] = [
  { value: "all", label: "All types" },
  { value: "play", label: "Play (green)" },
  { value: "star", label: "Sparkle (cyan)" },
  { value: "bolt", label: "Bolt (pink)" },
  { value: "new", label: "New only" },
];

type SortValue = "for-you" | "newest" | "az";
const sortOptions: DropdownOption<SortValue>[] = [
  { value: "for-you", label: "For You" },
  { value: "newest", label: "Newest" },
  { value: "az", label: "A to Z" },
];

const PAGE = 24;

export function AllAnimationsPage({ q, tab }: { q?: string; tab?: string }) {
  const navigate = useNavigate();
  const activeTab = categoryIds.find((c) => c === tab);
  const [query, setQuery] = useState(q ?? "");
  const [filter, setFilter] = useState<FilterValue>("all");
  const [sort, setSort] = useState<SortValue>("for-you");
  const [visible, setVisible] = useState(PAGE);

  // search coming from the sidebar / For you page (?q=...)
  useEffect(() => setQuery(q ?? ""), [q]);
  useEffect(() => setVisible(PAGE), [query, activeTab, filter, sort]);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();
    let list = allAnimations.filter((a) => {
      if (needle && !a.title.toLowerCase().includes(needle)) return false;
      if (activeTab && categoryOf(a.title) !== activeTab) return false;
      if (filter === "new") return a.isNew;
      if (filter !== "all") return a.kind === filter;
      return true;
    });
    if (sort === "newest") list = [...list].sort((a, b) => Number(b.isNew) - Number(a.isNew));
    if (sort === "az") list = [...list].sort((a, b) => a.title.localeCompare(b.title));
    return list;
  }, [query, activeTab, filter, sort]);

  const setTab = (id: CategoryId) => navigate({ to: "/app/animations", search: (prev) => ({ ...prev, tab: activeTab === id ? undefined : id }) });
  const submit = (e: FormEvent) => {
    e.preventDefault();
    const v = query.trim();
    navigate({ to: "/app/animations", search: (prev) => ({ ...prev, q: v || undefined }) });
  };
  const clearAll = () => {
    setQuery("");
    setFilter("all");
    navigate({ to: "/app/animations", search: {} });
  };

  return (
    <div className="pb-16">
      {/* ---------- hero ---------- */}
      <section className="relative isolate px-4 pb-[125px] pt-[110px] text-center">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10"
          style={{
            backgroundImage: "radial-gradient(rgba(255,255,255,0.06) 1px, transparent 1px)",
            backgroundSize: "9px 9px",
            maskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
            WebkitMaskImage: "linear-gradient(to bottom, black 45%, transparent 100%)",
          }}
        />
        <div className="relative">
          <span
            className="inline-block -skew-x-6 rounded-lg px-4 py-[5px] font-display text-[13px] font-bold italic text-black"
            style={{ background: "linear-gradient(90deg,#33e0ff,#ff55cc)" }}
          >
            800+ Animations
          </span>
          <h1
            className="mt-3 flex flex-wrap items-center justify-center gap-x-[14px] font-display text-[clamp(26px,3vw,38px)] font-extrabold uppercase leading-[1.15] tracking-[-0.02em]"
            style={{ color: "#d4d4dc" }}
          >
            <span style={{ backgroundImage: "linear-gradient(180deg,#fff 20%,#85858f 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Search</span>
            <span className="grid h-[34px] w-[34px] place-items-center rounded-[9px] border border-white/25 bg-[#0b0b10]">
              <MotionIcon className="h-6 w-6" />
            </span>
            <span style={{ backgroundImage: "linear-gradient(180deg,#fff 20%,#85858f 100%)", WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Motion graphics</span>
          </h1>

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
        </div>
      </section>

      {/* ---------- tabs + filter / sort ---------- */}
      <div className="mx-auto w-full max-w-[1260px] px-[clamp(14px,4vw,52px)]">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-4 px-2">
          <div className="flex flex-wrap gap-[10px]" role="tablist" aria-label="Categories">
            {tabs.map(({ id, label, icon: Icon, color, fill }) => {
              const on = activeTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={on}
                  onClick={() => setTab(id)}
                  className={`flex h-11 items-center gap-2 rounded-full px-[18px] font-display text-[14px] font-bold uppercase tracking-wide transition-colors ${
                    on ? "bg-[#26262d] text-white ring-1 ring-white/25" : "bg-[#121217] text-[#b8bac4] hover:bg-[#1a1a20] hover:text-white"
                  }`}
                >
                  <Icon className="h-[17px] w-[17px]" style={{ color, fill: fill ? color : "none" }} />
                  {label}
                </button>
              );
            })}
          </div>
          <div className="flex items-center gap-6">
            <Dropdown label="Filter" options={filterOptions} value={filter} onChange={setFilter} />
            <Dropdown label={sortOptions.find((o) => o.value === sort)?.label ?? "For You"} options={sortOptions} value={sort} onChange={setSort} />
          </div>
        </div>

        {/* ---------- results ---------- */}
        {results.length === 0 ? (
          <div className="grid place-items-center py-24 text-center">
            <div>
              <p className="font-display text-[20px] font-bold text-white">No animations found</p>
              <p className="mt-2 text-[14px] text-[#8b8e9b]">Try another word, or clear the filters.</p>
              <button type="button" onClick={clearAll} className="mt-5 h-10 rounded-full bg-white px-5 text-[14px] font-medium text-black">
                Clear all
              </button>
            </div>
          </div>
        ) : (
          <>
            <AnimationGrid items={results.slice(0, visible)} className="mt-[29px]" />
            {visible < results.length && <ShowMoreButton onClick={() => setVisible((v) => v + PAGE)} />}
          </>
        )}
      </div>
    </div>
  );
}
