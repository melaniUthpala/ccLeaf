import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Outlet, useNavigate, useRouterState } from "@tanstack/react-router";
import { X } from "lucide-react";
import { AddToCollectionDialog } from "@/components/app/AddToCollectionDialog";
import { Sidebar } from "@/components/app/Sidebar";
import { TopBar } from "@/components/app/TopBar";
import { AppUiContext, type AppUi } from "@/components/app/ui-context";
import type { Animation } from "@/data/animations";
import { useHydrated, useUser } from "@/lib/auth";

const COLLAPSE_KEY = "ccleaf-sidebar-collapsed";

/**
 * Layout for every /app/* page.
 *  - needs a logged-in demo user, otherwise goes to /login
 *  - most pages: top bar + sidebar + scrolling "panel"  (panel layout)
 *  - /app/plans: top bar + normal page scroll, no sidebar (page layout)
 */
export function AppShell() {
  const user = useUser();
  const ready = useHydrated();
  const navigate = useNavigate();
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const pageLayout = pathname === "/app/plans";
  const editorLayout = pathname.startsWith("/app/animation/");

  const [drawer, setDrawer] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [toast, setToast] = useState<string | null>(null);
  const [addTarget, setAddTarget] = useState<Animation | null>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const panelRef = useRef<HTMLElement>(null);

  // login guard (localStorage only exists in the browser, so check after hydration)
  useEffect(() => {
    if (ready && !user) navigate({ to: "/login", replace: true });
  }, [ready, user, navigate]);

  // remember the collapsed sidebar
  useEffect(() => {
    try {
      setCollapsed(localStorage.getItem(COLLAPSE_KEY) === "1");
    } catch {
      /* ignore */
    }
  }, []);
  const toggleCollapse = () => {
    setCollapsed((c) => {
      try {
        localStorage.setItem(COLLAPSE_KEY, c ? "0" : "1");
      } catch {
        /* ignore */
      }
      return !c;
    });
  };

  // every page change: close the drawer and start at the top
  useEffect(() => {
    setDrawer(false);
    panelRef.current?.scrollTo({ top: 0 });
  }, [pathname]);

  // drawer: Escape closes, page behind does not scroll
  useEffect(() => {
    if (!drawer) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setDrawer(false);
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [drawer]);

  const notify = useCallback((message: string) => {
    setToast(message);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2600);
  }, []);
  const closeDrawer = useCallback(() => setDrawer(false), []);
  const openAddToCollection = useCallback((item: Animation) => setAddTarget(item), []);
  const closeAddToCollection = useCallback(() => setAddTarget(null), []);
  const ui = useMemo<AppUi>(() => ({ notify, closeDrawer, openAddToCollection }), [notify, closeDrawer, openAddToCollection]);

  if (!ready || !user) return <div className="min-h-dvh bg-[#0a0a0d]" />;

  return (
    <AppUiContext.Provider value={ui}>
      {editorLayout ? (
        <div className="min-h-dvh bg-black text-[#e8e8ec]">
          <Outlet />
        </div>
      ) : pageLayout ? (
        <div className="min-h-dvh bg-black text-[#e8e8ec]">
          <TopBar user={user} motionActive={false} floating onOpenDrawer={() => setDrawer(true)} />
          <Outlet />
        </div>
      ) : (
        <div className="flex h-dvh flex-col bg-[#0a0a0d] text-[#e8e8ec]">
          <TopBar user={user} motionActive floating={false} onOpenDrawer={() => setDrawer(true)} />
          <div className="flex min-h-0 flex-1 gap-[5px] px-1 pb-1">
            <aside
              className={`hidden shrink-0 overflow-hidden rounded-2xl border border-[#222328] lg:block ${collapsed ? "w-[60px]" : "w-[250px]"}`}
              aria-label="Sidebar"
            >
              <Sidebar collapsed={collapsed} onToggleCollapse={toggleCollapse} />
            </aside>
            <main ref={panelRef} className="app-scroll min-w-0 flex-1 overflow-y-auto rounded-2xl border border-[#222328]">
              <Outlet />
            </main>
          </div>
        </div>
      )}

      {/* mobile drawer */}
      <div className={`fixed inset-0 z-50 lg:hidden ${drawer ? "" : "pointer-events-none"}`} aria-hidden={!drawer}>
        <div onClick={() => setDrawer(false)} className={`absolute inset-0 bg-black/70 transition-opacity duration-200 ${drawer ? "opacity-100" : "opacity-0"}`} />
        <aside
          className={`absolute inset-y-0 left-0 w-[280px] max-w-[85vw] border-r border-[#222328] bg-[#0a0a0d] transition-transform duration-200 ${drawer ? "translate-x-0" : "-translate-x-full"}`}
          aria-label="Menu"
        >
          <button type="button" onClick={() => setDrawer(false)} aria-label="Close menu" className="absolute right-2 top-2 z-10 grid h-8 w-8 place-items-center rounded-lg text-[#8b8e9b] hover:text-white">
            <X className="h-[18px] w-[18px]" />
          </button>
          <div className="h-full pt-9">
            <Sidebar onNavigate={() => setDrawer(false)} />
          </div>
        </aside>
      </div>

      <AddToCollectionDialog item={addTarget} onClose={closeAddToCollection} />

      {/* demo message */}
      <div
        role="status"
        className={`pointer-events-none fixed bottom-6 left-1/2 z-[60] -translate-x-1/2 rounded-full border border-[#2a2b30] bg-[#141417] px-4 py-2 text-[13px] text-[#d4d4d8] shadow-xl transition-all duration-200 ${
          toast ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
        }`}
      >
        {toast}
      </div>
    </AppUiContext.Provider>
  );
}
