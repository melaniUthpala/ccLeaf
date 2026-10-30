import { useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Bell, Menu, Search } from "lucide-react";
import { AppLogoTile, DotsGridIcon, MotionIcon, VaultIcon } from "@/components/app/icons";
import { NotificationsPopup } from "@/components/app/NotificationsPopup";
import { UserMenu } from "@/components/app/UserMenu";
import { useAppUi } from "@/components/app/ui-context";
import { brand } from "@/data/site";
import type { User } from "@/lib/auth";

type Open = null | "notifications" | "user";

const roundBtn =
  "grid h-[34px] w-[34px] shrink-0 place-items-center rounded-xl bg-[#161619] text-[#9a9ca6] transition-colors hover:bg-[#202025] hover:text-white";

export function TopBar({
  user,
  motionActive,
  floating,
  onOpenDrawer,
}: {
  user: User;
  /** true on the animation pages (Motion tab highlighted), false on the pricing page */
  motionActive: boolean;
  /** true on the pricing page: bar sticks to the top of a normally scrolling page */
  floating: boolean;
  onOpenDrawer: () => void;
}) {
  const [open, setOpen] = useState<Open>(null);
  const ref = useRef<HTMLElement>(null);
  const { notify } = useAppUi();

  // close popups on outside click / Escape
  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(null);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(null);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <header
      ref={ref}
      className={`relative z-40 flex h-[54px] shrink-0 items-center justify-between pl-2 pr-3 sm:pr-4 lg:pr-8 ${
        floating ? "sticky top-0 bg-black/75 backdrop-blur-md" : ""
      }`}
    >
      {floating && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-full h-5 bg-gradient-to-b from-black/70 to-transparent" />}

      {/* ---------- left ---------- */}
      <div className="flex min-w-0 items-center">
        <button type="button" aria-label="Open menu" onClick={onOpenDrawer} className={`${roundBtn} mr-2 lg:hidden ${floating ? "hidden" : ""}`}>
          <Menu className="h-[18px] w-[18px]" />
        </button>
        <Link to="/app" className="flex items-center gap-[10px]" aria-label={`${brand.name} home`}>
          <AppLogoTile className="h-6 w-6" />
          <span className="font-display text-[18px] font-bold leading-none text-white">{brand.name}</span>
        </Link>

        <nav className="ml-4 flex items-center gap-[14px]" aria-label="Product">
          <Link
            to="/app"
            className={`flex h-[35px] items-center gap-2 rounded-full border px-[14px] text-[15px] font-medium transition-colors ${
              motionActive
                ? "border-[#2a1a5e] bg-[#180f30] text-[#c9b8ff]"
                : "border-transparent text-[#9a9ca6] hover:text-white"
            }`}
          >
            <MotionIcon className={`h-5 w-5 ${motionActive ? "" : "opacity-60 grayscale"}`} />
            Motion
          </Link>
          <span className="hidden cursor-default items-center gap-2 text-[15px] font-medium text-[#8b8e9b] sm:flex" title="Coming soon">
            <VaultIcon className="h-5 w-5" />
            Vault
            <span className="rounded-md bg-[#1c1c20] px-1.5 py-[3px] text-[10px] font-bold leading-none text-[#7b7d86]">SOON</span>
          </span>
        </nav>
      </div>

      {/* ---------- right ---------- */}
      <div className="flex items-center gap-[10px]">
        <Link to="/app/animations" aria-label="Search animations" className={`${roundBtn} hidden sm:grid`}>
          <Search className="h-[18px] w-[18px]" />
        </Link>
        <Link
          to="/app/plans"
          className="flex h-[34px] items-center rounded-xl bg-[#161619] px-[14px] text-[14px] font-medium text-[#d4d4d8] transition-colors hover:bg-[#202025] hover:text-white"
        >
          Pricing
        </Link>
        <span aria-hidden="true" className="hidden h-[18px] w-px bg-[#2a2b30] sm:block" />

        <div className="relative">
          <button
            type="button"
            aria-label="Notifications"
            aria-expanded={open === "notifications"}
            onClick={() => setOpen(open === "notifications" ? null : "notifications")}
            className={`${roundBtn} ${open === "notifications" ? "bg-[#202025] text-white" : ""}`}
          >
            <Bell className="h-[18px] w-[18px]" />
          </button>
          {open === "notifications" && <NotificationsPopup />}
        </div>

        <button
          type="button"
          aria-label="Apps"
          onClick={() => notify("The apps menu is not part of this demo yet.")}
          className={`${roundBtn} hidden sm:grid`}
        >
          <DotsGridIcon />
        </button>

        <div className="relative">
          <button
            type="button"
            aria-label="Account menu"
            aria-expanded={open === "user"}
            onClick={() => setOpen(open === "user" ? null : "user")}
            className="grid h-[34px] w-[34px] place-items-center rounded-full border-[1.5px] border-[#2b2c31] transition-colors hover:border-[#4a4b52]"
          >
            <span className="grid h-6 w-6 place-items-center rounded-full bg-[#f06a0c] text-[13px] font-medium text-white">{user.initial}</span>
          </button>
          {open === "user" && <UserMenu user={user} onClose={() => setOpen(null)} />}
        </div>
      </div>
    </header>
  );
}
