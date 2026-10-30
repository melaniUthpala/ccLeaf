import { useCallback, useEffect, useRef, useState } from "react";
import { Link } from "@tanstack/react-router";
import { Archive, ChevronDown, Download, LayoutGrid, Palette, Redo2, RotateCw, Undo2 } from "lucide-react";
import { KindIcon } from "@/components/app/KindIcon";
import { UserMenu } from "@/components/app/UserMenu";
import { useAppUi } from "@/components/app/ui-context";
import { EditorControls } from "@/components/editor/EditorControls";
import { EditorLeftPanel, type PanelId } from "@/components/editor/EditorLeftPanel";
import { EditorPreview, type PreviewHandle } from "@/components/editor/EditorPreview";
import { ExportPopup } from "@/components/editor/ExportPopup";
import { defaultExport, useSettings, type ExportOptions } from "@/components/editor/editor-state";
import { Logo } from "@/components/site/Logo";
import { brand } from "@/data/site";
import { getAnimation, type Animation } from "@/data/animations";
import { useUser } from "@/lib/auth";

const rail: { id: PanelId; label: string; icon: typeof LayoutGrid }[] = [
  { id: "explore", label: "Explore animations", icon: LayoutGrid },
  { id: "variants", label: "Variants", icon: Archive },
  { id: "presets", label: "Presets", icon: Palette },
];

const topBtn = "grid h-[43px] w-[43px] place-items-center rounded-full border border-[#1d1d20] bg-black text-[#c9cad1] transition-colors hover:border-[#34353d] hover:text-white disabled:cursor-not-allowed disabled:opacity-35 disabled:hover:border-[#1d1d20] disabled:hover:text-[#c9cad1]";

/** /app/animation/:id  -  the "original" page of one animation (demo editor: nothing is really rendered). */
export function EditorPage({ id }: { id: string }) {
  const item = getAnimation(id);
  if (!item) {
    return (
      <div className="grid min-h-dvh place-items-center px-6 text-center">
        <div>
          <h1 className="font-display text-[26px] font-bold text-white">Animation not found</h1>
          <p className="mt-2 text-[14px] text-[#8b8e9b]">This animation does not exist in the demo catalogue.</p>
          <Link to="/app/animations" className="mt-6 inline-flex h-10 items-center rounded-full bg-white px-6 text-[14px] font-medium text-black">Browse animations</Link>
        </div>
      </div>
    );
  }
  // key = reset every setting when you jump to another animation
  return <Editor key={item.id} item={item} />;
}

function Editor({ item }: { item: Animation }) {
  const user = useUser();
  const { notify } = useAppUi();
  const { settings, patch, undo, redo, reset, canUndo, canRedo } = useSettings();
  const [panel, setPanel] = useState<PanelId | null>("explore");
  const [exportOpen, setExportOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);
  const [titleMenu, setTitleMenu] = useState(false);
  const [exportOptions, setExportOptions] = useState<ExportOptions>(defaultExport);
  const handle = useRef<PreviewHandle | null>(null);
  const titleBox = useRef<HTMLDivElement>(null);
  const userBox = useRef<HTMLDivElement>(null);

  const registerHandle = useCallback((h: PreviewHandle) => {
    handle.current = h;
  }, []);

  // close the little menus on outside click / Escape
  useEffect(() => {
    if (!titleMenu && !userOpen) return;
    const onDown = (e: MouseEvent) => {
      if (titleMenu && titleBox.current && !titleBox.current.contains(e.target as Node)) setTitleMenu(false);
      if (userOpen && userBox.current && !userBox.current.contains(e.target as Node)) setUserOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setTitleMenu(false);
        setUserOpen(false);
      }
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [titleMenu, userOpen]);

  const doExport = () => {
    setExportOpen(false);
    notify(`Export (${exportOptions.resolution}, ${exportOptions.format.toUpperCase()}, ${exportOptions.fps} fps) needs a server renderer, so it is not part of this demo.`);
  };

  if (!user) return null;

  return (
    <div className="flex min-h-dvh flex-col bg-black px-[10px] pb-[10px] lg:h-dvh lg:min-h-0">
      {/* ---------- top bar ---------- */}
      <header className="relative z-30 flex h-[70px] shrink-0 items-center justify-between gap-3">
        <Link to="/app" aria-label={`${brand.name} dashboard`} className="flex h-[44px] items-center gap-2 rounded-full border border-[#1d1d20] bg-black px-5 font-display text-[16px] font-bold text-white hover:border-[#34353d]">
          <Logo className="h-[18px] w-auto" />
          {brand.name}
        </Link>

        <div ref={titleBox} className="relative min-w-0">
          <button type="button" aria-expanded={titleMenu} onClick={() => setTitleMenu((o) => !o)} className="flex max-w-[52vw] items-center gap-2 text-white hover:opacity-85">
            <KindIcon kind={item.kind} className="h-4 w-4 shrink-0" />
            <span className="truncate font-display text-[clamp(14px,1.3vw,17px)] font-bold">{item.title}</span>
            <ChevronDown className="h-4 w-4 shrink-0 text-[#8b8e9b]" />
          </button>
          {titleMenu && (
            <div role="menu" className="absolute left-1/2 top-[calc(100%+10px)] z-40 w-[210px] -translate-x-1/2 rounded-2xl border border-[#26272c] bg-black p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.75)]">
              <Link to="/app/animations" role="menuitem" className="flex h-10 items-center rounded-xl px-3 text-[14px] text-white hover:bg-white/[0.07]">All animations</Link>
              <button type="button" role="menuitem" onClick={() => { reset(); setTitleMenu(false); }} className="flex h-10 w-full items-center rounded-xl px-3 text-left text-[14px] text-white hover:bg-white/[0.07]">Reset all changes</button>
            </div>
          )}
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="hidden h-[43px] items-center rounded-full border border-[#1d1d20] bg-black px-1 sm:flex">
            <button type="button" onClick={undo} disabled={!canUndo} aria-label="Undo" className="grid h-9 w-9 place-items-center rounded-full text-[#c9cad1] hover:text-white disabled:cursor-not-allowed disabled:opacity-35">
              <Undo2 className="h-[18px] w-[18px]" />
            </button>
            <button type="button" onClick={redo} disabled={!canRedo} aria-label="Redo" className="grid h-9 w-9 place-items-center rounded-full text-[#c9cad1] hover:text-white disabled:cursor-not-allowed disabled:opacity-35">
              <Redo2 className="h-[18px] w-[18px]" />
            </button>
          </div>
          <button type="button" onClick={reset} aria-label="Reset all changes" className={`${topBtn} hidden sm:grid`}>
            <RotateCw className="h-[18px] w-[18px]" />
          </button>

          <div className="relative">
            <button type="button" aria-expanded={exportOpen} onClick={() => setExportOpen((o) => !o)} className="flex h-[40px] items-center gap-2 rounded-full px-5 font-display text-[15px] font-bold text-white transition-[filter] hover:brightness-110" style={{ background: "linear-gradient(180deg,#5b3df5,#4a2fe0)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)" }}>
              <Download className="h-4 w-4" /> Export
            </button>
            {exportOpen && <ExportPopup value={exportOptions} onChange={setExportOptions} onExport={doExport} onClose={() => setExportOpen(false)} />}
          </div>

          <div ref={userBox} className="relative">
            <button type="button" aria-label="Account menu" aria-expanded={userOpen} onClick={() => setUserOpen((o) => !o)} className="grid h-[40px] w-[40px] place-items-center rounded-full border-[1.5px] border-[#2b2c31] hover:border-[#4a4b52]">
              <span className="grid h-[30px] w-[30px] place-items-center rounded-full bg-[#f06a0c] text-[15px] font-medium text-white">{user.initial}</span>
            </button>
            {userOpen && <UserMenu user={user} onClose={() => setUserOpen(false)} />}
          </div>
        </div>
      </header>

      {/* ---------- body ---------- */}
      <div className={`grid min-h-0 flex-1 gap-4 lg:gap-x-4 ${panel ? "lg:grid-cols-[60px_349px_minmax(0,1fr)_479px]" : "lg:grid-cols-[60px_minmax(0,1fr)_479px]"}`}>
        <nav className="hidden self-center rounded-[28px] border border-[#1d1d20] bg-black p-[10px] lg:flex lg:flex-col lg:items-center lg:gap-2" aria-label="Editor tools">
          {rail.map(({ id, label, icon: Icon }) => {
            const on = panel === id;
            return (
              <button key={id} type="button" aria-label={label} title={label} aria-pressed={on} onClick={() => setPanel(on ? null : id)} className={`grid h-[40px] w-[40px] place-items-center rounded-xl transition-colors ${on ? "bg-white text-black" : "text-[#9a9ca6] hover:text-white"}`}>
                <Icon className="h-5 w-5" />
              </button>
            );
          })}
        </nav>

        {panel && (
          <div className="hidden min-h-0 lg:block">
            <EditorLeftPanel panel={panel} item={item} onClose={() => setPanel(null)} />
          </div>
        )}

        <div className="app-scroll min-h-0 min-w-0 lg:mx-3 lg:overflow-y-auto">
          <EditorPreview item={item} settings={settings} registerHandle={registerHandle} />
        </div>

        <EditorControls
          settings={settings}
          patch={patch}
          onSnap={() => notify("Snap (saving a picture of this frame) is not part of this demo.")}
          onPreview={() => {
            handle.current?.restart();
            notify("Preview restarted. This is a demo preview, nothing is rendered.");
          }}
        />
      </div>

    </div>
  );
}
