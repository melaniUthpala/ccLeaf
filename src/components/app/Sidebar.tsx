import { useState, type FormEvent } from "react";
import { Link, useNavigate, useRouterState } from "@tanstack/react-router";
import { Compass, Flame, Archive, PanelLeft, Pin, Plus, Search } from "lucide-react";
import { AllAnimationsIcon } from "@/components/app/icons";
import { GetStartedButton } from "@/components/app/GetStartedButton";
import { usePins } from "@/lib/pins";
import emptyState from "@/assets/app/empty-state.webp";

const nav = [
  { to: "/app", label: "For you", icon: Flame, exact: true },
  { to: "/app/new-drops", label: "New Drops", icon: Compass, exact: false },
  { to: "/app/animations", label: "All animations", icon: AllAnimationsIcon, exact: false },
] as const;

export function Sidebar({
  collapsed = false,
  onToggleCollapse,
  onNavigate,
}: {
  collapsed?: boolean;
  /** omit in the mobile drawer (no collapse button there) */
  onToggleCollapse?: () => void;
  onNavigate?: () => void;
}) {
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const navigate = useNavigate();
  const { pins } = usePins();
  const [query, setQuery] = useState("");

  const isActive = (to: string, exact?: boolean) => (exact ? pathname === to : pathname === to || pathname.startsWith(to + "/"));

  const submitSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    navigate({ to: "/app/animations", search: q ? { q } : {} });
    onNavigate?.();
  };

  const itemBase = "flex h-9 items-center rounded-[14px] text-[15px] font-medium transition-colors";
  const itemState = (active: boolean) =>
    active
      ? "bg-[#232326] text-[#f4f4f5] shadow-[inset_0_1px_0_rgba(255,255,255,0.14)]"
      : "text-[#8b8e9b] hover:bg-white/[0.04] hover:text-white";

  /* ------------------------------------------------ collapsed rail */
  if (collapsed) {
    return (
      <div className="flex h-full flex-col items-center gap-[5px] px-2 pb-2 pt-2">
        <button type="button" onClick={onToggleCollapse} aria-label="Expand sidebar" title="Expand sidebar" className="grid h-9 w-9 place-items-center rounded-[14px] text-[#7b7d86] hover:bg-white/[0.06] hover:text-white">
          <PanelLeft className="h-[18px] w-[18px]" />
        </button>
        <Link to="/app/animations" aria-label="Search" title="Search" className="mb-4 grid h-9 w-9 place-items-center rounded-[14px] bg-[#161619] text-[#9a9ca6] hover:text-white">
          <Search className="h-[18px] w-[18px]" />
        </Link>
        {nav.map(({ to, label, icon: Icon, exact }) => (
          <Link key={to} to={to} aria-label={label} title={label} className={`${itemBase} w-9 justify-center ${itemState(isActive(to, exact))}`}>
            <Icon className="h-5 w-5" />
          </Link>
        ))}
        <Link to="/app/collections" aria-label="Collections" title="Collections" className={`${itemBase} mt-[15px] w-9 justify-center ${itemState(isActive("/app/collections"))}`}>
          <Archive className="h-5 w-5" />
        </Link>
        <div className="mt-auto">
          <GetStartedButton compact />
        </div>
      </div>
    );
  }

  /* ------------------------------------------------ full sidebar */
  return (
    <div className="flex h-full flex-col px-2 pb-2 pt-2">
      <div className="flex items-center gap-[10px]">
        <form onSubmit={submitSearch} role="search" className="flex h-9 min-w-0 flex-1 items-center gap-[10px] rounded-[14px] bg-[#161619] px-3 focus-within:ring-1 focus-within:ring-[#3a3b42]">
          <Search className="h-[18px] w-[18px] shrink-0 text-[#8b8e9b]" aria-hidden="true" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search"
            aria-label="Search animations"
            className="min-w-0 flex-1 bg-transparent text-[15px] text-[#f4f4f5] outline-none placeholder:text-[#9a9ca6]"
          />
        </form>
        {onToggleCollapse && (
          <button type="button" onClick={onToggleCollapse} aria-label="Collapse sidebar" title="Collapse sidebar" className="grid h-9 w-8 shrink-0 place-items-center rounded-lg text-[#7b7d86] hover:text-white">
            <PanelLeft className="h-[18px] w-[18px]" />
          </button>
        )}
      </div>

      <nav aria-label="Dashboard" className="mt-5 flex flex-col gap-[5px]">
        {nav.map(({ to, label, icon: Icon, exact }) => (
          <Link key={to} to={to} onClick={onNavigate} className={`${itemBase} gap-[9px] px-3 ${itemState(isActive(to, exact))}`}>
            <Icon className="h-5 w-5 shrink-0" />
            {label}
          </Link>
        ))}
        <Link to="/app/collections" onClick={onNavigate} className={`${itemBase} mt-[15px] gap-[9px] px-3 ${itemState(isActive("/app/collections"))}`}>
          <Archive className="h-5 w-5 shrink-0" />
          Collections
          <span className="ml-auto -rotate-3 rounded-md bg-[#a6ff00] px-1.5 py-[2px] text-[10px] font-extrabold leading-[12px] text-black">NEW</span>
        </Link>
      </nav>

      <div className="mt-[22px] flex items-center justify-between px-4 text-[14px] text-[#6b6e78]">
        <span>Pinned</span>
        <Link to="/app/collections" onClick={onNavigate} aria-label="Pin a collection" className="grid h-6 w-6 place-items-center rounded-md hover:text-white">
          <Plus className="h-[18px] w-[18px]" />
        </Link>
      </div>

      <div className="app-scroll mt-2 min-h-0 flex-1 overflow-y-auto">
        {pins.length === 0 ? (
          <div className="flex flex-col items-center px-2 pt-2 text-center">
            <img src={emptyState} alt="" className="w-[148px] select-none" draggable={false} />
            <p className="mt-1 text-[13px] text-[#8b8e9b]">No pinned collections yet</p>
          </div>
        ) : (
          <ul className="flex flex-col gap-[3px]">
            {pins.map((title) => (
              <li key={title}>
                <Link to="/app/collections" onClick={onNavigate} className="flex h-9 items-center gap-[9px] rounded-[14px] px-3 text-[14px] text-[#8b8e9b] hover:bg-white/[0.04] hover:text-white">
                  <Pin className="h-4 w-4 shrink-0 text-[#a6ff00]" />
                  <span className="truncate">{title}</span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="pt-2">
        <GetStartedButton onNavigate={onNavigate} />
      </div>
    </div>
  );
}
