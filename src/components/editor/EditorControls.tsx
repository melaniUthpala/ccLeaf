import { useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import { Camera, ChevronDown, Copy, Image as ImageIcon, Link2, Palette, RotateCcw, Search, SlidersHorizontal, Sparkles, Type, Upload, X } from "lucide-react";
import { useAppUi } from "@/components/app/ui-context";
import { defaultSettings, type Settings } from "@/components/editor/editor-state";

type TabId = "all" | "colors" | "text" | "media" | "values";
const tabs: { id: TabId; label: string; icon: typeof Sparkles }[] = [
  { id: "all", label: "All", icon: Sparkles },
  { id: "colors", label: "Colors", icon: Palette },
  { id: "text", label: "Text", icon: Type },
  { id: "media", label: "Media", icon: ImageIcon },
  { id: "values", label: "Values", icon: SlidersHorizontal },
];

type Group = {
  id: string;
  label: string;
  tab: Exclude<TabId, "all">;
  keys: (keyof Settings)[];
  section?: "text-colors" | "display";
  body: (p: { settings: Settings; patch: (p: Partial<Settings>) => void }) => ReactNode;
};

/* ------------------------------------------------ small controls */
function ColorRow({ value, swatches, onPick }: { value: string; swatches: string[]; onPick: (c: string) => void }) {
  const custom = !swatches.includes(value);
  return (
    <div className="flex flex-wrap items-center gap-3 pt-3">
      {swatches.map((c) => (
        <button key={c} type="button" aria-label={`Use colour ${c}`} aria-pressed={value === c} onClick={() => onPick(c)} className={`h-[30px] w-[30px] rounded-full transition-transform hover:scale-110 ${value === c ? "ring-2 ring-white ring-offset-2 ring-offset-black" : ""}`} style={{ background: c }} />
      ))}
      <label className={`relative flex h-[46px] w-[100px] cursor-pointer items-center gap-2 rounded-xl border px-2 ${custom ? "border-white" : "border-[#2a2b30]"}`}>
        <span className="h-[22px] w-[22px] shrink-0 rounded-full" style={{ background: "conic-gradient(#ff3b30,#ffcc00,#34c759,#00c7be,#007aff,#af52de,#ff3b30)", boxShadow: "inset 0 0 0 5px #000" }} />
        <span className="h-[26px] flex-1 rounded-lg border border-white/10" style={{ background: value === "transparent" ? "#000" : value }} />
        <input type="color" aria-label="Custom colour" value={value === "transparent" ? "#000000" : value} onChange={(e) => onPick(e.target.value)} className="absolute inset-0 h-full w-full cursor-pointer opacity-0" />
      </label>
    </div>
  );
}

function Header({ label, onCopy, onReset }: { label: string; onCopy: () => void; onReset: () => void }) {
  return (
    <div className="flex items-center justify-between">
      <span className="flex items-center gap-1.5 text-[16px] font-medium text-[#d4d4d8]">
        {label} <ChevronDown className="h-4 w-4 text-[#6b6e78]" />
      </span>
      <span className="flex items-center gap-3 text-[#4a4c55]">
        <button type="button" aria-label={`Copy ${label}`} onClick={onCopy} className="hover:text-white">
          <Copy className="h-[15px] w-[15px]" />
        </button>
        <button type="button" aria-label={`Reset ${label}`} onClick={onReset} className="hover:text-white">
          <RotateCcw className="h-[15px] w-[15px]" />
        </button>
      </span>
    </div>
  );
}

const swatchSets = {
  text: ["#ffffff", "#ff5ec4", "#a6ff00"],
  desc: ["#d4d4d8", "#22d3ee", "#ffd23f"],
  bg: ["#5b4a9a", "#14705f", "#2bb5c9"],
};

const groups: Group[] = [
  { id: "background", label: "Background Color", tab: "colors", keys: ["background"], body: ({ settings, patch }) => <ColorRow value={settings.background} swatches={swatchSets.bg} onPick={(c) => patch({ background: c })} /> },
  { id: "titleColor", label: "Title Text Color", tab: "colors", section: "text-colors", keys: ["titleColor"], body: ({ settings, patch }) => <ColorRow value={settings.titleColor} swatches={swatchSets.text} onPick={(c) => patch({ titleColor: c })} /> },
  { id: "descColor", label: "Description Text Color", tab: "colors", section: "text-colors", keys: ["descColor"], body: ({ settings, patch }) => <ColorRow value={settings.descColor} swatches={swatchSets.desc} onPick={(c) => patch({ descColor: c })} /> },
  {
    id: "titleText", label: "Title Text", tab: "text", keys: ["titleText"],
    body: ({ settings, patch }) => <textarea value={settings.titleText} onChange={(e) => patch({ titleText: e.target.value })} maxLength={80} placeholder="Your title goes here." className="mt-3 h-[84px] w-full resize-none rounded-2xl bg-[#0d0d10] p-4 text-[16px] text-white outline-none placeholder:text-[#5c5e66] focus:ring-1 focus:ring-[#3a3b44]" />,
  },
  {
    id: "descText", label: "Description Text", tab: "text", keys: ["descText"],
    body: ({ settings, patch }) => <textarea value={settings.descText} onChange={(e) => patch({ descText: e.target.value })} maxLength={160} placeholder="Custom ccLeaf text goes here." className="mt-3 h-[120px] w-full resize-none rounded-2xl bg-[#0d0d10] p-4 text-[16px] text-white outline-none placeholder:text-[#5c5e66] focus:ring-1 focus:ring-[#3a3b44]" />,
  },
  { id: "image", label: "Main Media Image", tab: "media", keys: ["image"], body: ({ settings, patch }) => <ImagePicker value={settings.image} onChange={(v) => patch({ image: v })} /> },
  {
    id: "speed", label: "Speed", tab: "values", section: "display", keys: ["speed"],
    body: ({ settings, patch }) => <Range value={settings.speed} min={0.5} max={2} step={0.1} format={(v) => `${v.toFixed(1)}x`} onChange={(v) => patch({ speed: v })} />,
  },
  {
    id: "scale", label: "Scale", tab: "values", section: "display", keys: ["scale"],
    body: ({ settings, patch }) => <Range value={settings.scale} min={50} max={150} step={5} format={(v) => `${v}%`} onChange={(v) => patch({ scale: v })} />,
  },
];

function Range({ value, min, max, step, format, onChange }: { value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void }) {
  return (
    <div className="flex items-center gap-4 pt-3">
      <input type="range" value={value} min={min} max={max} step={step} onChange={(e) => onChange(Number(e.target.value))} className="h-1 flex-1 cursor-pointer accent-[#a6ff00]" />
      <span className="w-12 text-right text-[14px] tabular-nums text-[#c9cad1]">{format(value)}</span>
    </div>
  );
}

function ImagePicker({ value, onChange }: { value: string | null; onChange: (v: string | null) => void }) {
  const file = useRef<HTMLInputElement>(null);
  const last = useRef<string | null>(null);

  // free the temporary image address when it is replaced or the editor closes
  useEffect(() => {
    if (last.current && last.current !== value) URL.revokeObjectURL(last.current);
    last.current = value;
  }, [value]);
  useEffect(() => () => {
    if (last.current) URL.revokeObjectURL(last.current);
  }, []);

  return (
    <div className="pt-3">
      <input ref={file} type="file" accept="image/*" className="sr-only" aria-label="Choose an image" onChange={(e) => {
        const f = e.target.files?.[0];
        if (f) onChange(URL.createObjectURL(f));
        e.target.value = "";
      }} />
      <div className="relative grid h-[117px] w-[191px] place-items-center overflow-hidden rounded-2xl bg-[#0d0d10]">
        {value ? (
          <>
            <img src={value} alt="Chosen" className="h-full w-full object-cover" />
            <button type="button" aria-label="Remove image" onClick={() => onChange(null)} className="absolute right-2 top-2 grid h-6 w-6 place-items-center rounded-full bg-black/70 text-white hover:bg-black">
              <X className="h-3.5 w-3.5" />
            </button>
          </>
        ) : (
          <button type="button" onClick={() => file.current?.click()} className="flex flex-col items-center gap-2 text-[13px] text-[#8b8e9b] hover:text-white">
            <Upload className="h-5 w-5" /> Upload image
          </button>
        )}
      </div>
      {value && (
        <button type="button" onClick={() => file.current?.click()} className="mt-2 text-[13px] text-[#8b8e9b] hover:text-white">
          Change image
        </button>
      )}
    </div>
  );
}

function Section({ title, tone, open, onToggle, children }: { title: string; tone: "teal" | "blue"; open: boolean; onToggle: () => void; children: ReactNode }) {
  const bg = tone === "teal" ? "bg-[#0b3a39] text-[#2fe0c8]" : "bg-[#0b1f4a] text-[#4d8dff]";
  return (
    <div>
      <button type="button" onClick={onToggle} aria-expanded={open} className={`flex h-[50px] w-full items-center gap-3 rounded-xl px-5 text-[17px] font-medium ${bg}`}>
        <ChevronDown className={`h-5 w-5 transition-transform ${open ? "" : "-rotate-90"}`} /> {title}
      </button>
      {open && <div className="flex flex-col gap-7 px-2 pb-1 pt-6">{children}</div>}
    </div>
  );
}

/* ------------------------------------------------ the whole right panel */
export function EditorControls({ settings, patch, onSnap, onPreview }: { settings: Settings; patch: (p: Partial<Settings>) => void; onSnap: () => void; onPreview: () => void }) {
  const { notify } = useAppUi();
  const [tab, setTab] = useState<TabId>("all");
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState<Record<string, boolean>>({});

  const visible = useMemo(() => groups.filter((g) => (tab === "all" || g.tab === tab) && g.label.toLowerCase().includes(search.trim().toLowerCase())), [tab, search]);
  const forceOpen = tab !== "all" || search.trim() !== "";

  const renderGroup = (g: Group) => (
    <div key={g.id}>
      <Header
        label={g.label}
        onCopy={() => {
          const v = settings[g.keys[0]];
          void navigator.clipboard?.writeText(String(v ?? "")).then(() => notify("Copied."), () => notify("Could not copy."));
        }}
        onReset={() => patch(Object.fromEntries(g.keys.map((k) => [k, defaultSettings[k]])) as Partial<Settings>)}
      />
      {g.body({ settings, patch })}
    </div>
  );

  const flat = visible.filter((g) => !g.section);
  const sec = (id: "text-colors" | "display") => visible.filter((g) => g.section === id);

  return (
    <aside className="flex min-h-[520px] min-w-0 flex-col rounded-[28px] border border-[#1d1d20] bg-[#08080a] p-3 lg:h-full lg:min-h-0 sm:p-[14px]">
      <div className="flex flex-wrap items-center gap-1" role="tablist" aria-label="Customise">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} onClick={() => setTab(id)} className={`flex h-[40px] items-center gap-2 rounded-full px-4 text-[16px] font-medium transition-colors ${tab === id ? "bg-white text-black" : "text-[#8b8e9b] hover:text-white"}`}>
            <Icon className="h-[16px] w-[16px]" /> {label}
          </button>
        ))}
      </div>

      <label className="mt-3 flex h-[39px] items-center gap-3 rounded-xl bg-[#111113] px-3 focus-within:ring-1 focus-within:ring-[#3a3b44]">
        <Search className="h-[18px] w-[18px] text-[#8b8e9b]" aria-hidden="true" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search" aria-label="Search settings" className="min-w-0 flex-1 bg-transparent text-[16px] text-white outline-none placeholder:text-[#4f5058]" />
      </label>

      <div className="app-scroll mt-4 min-h-0 flex-1 overflow-y-auto pr-2">
        <div className="flex flex-col gap-7 px-1 pb-4">
          {flat.map(renderGroup)}
          {sec("text-colors").length > 0 && (
            <Section title="Text Colors" tone="teal" open={forceOpen || Boolean(open["text-colors"])} onToggle={() => setOpen((o) => ({ ...o, "text-colors": !o["text-colors"] }))}>
              {sec("text-colors").map(renderGroup)}
            </Section>
          )}
          {sec("display").length > 0 && (
            <Section title="Display Options" tone="blue" open={forceOpen || Boolean(open.display)} onToggle={() => setOpen((o) => ({ ...o, display: !o.display }))}>
              {sec("display").map(renderGroup)}
            </Section>
          )}
          {visible.length === 0 && <p className="py-10 text-center text-[14px] text-[#8b8e9b]">No settings match "{search}".</p>}
        </div>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-3 pt-1">
        <button type="button" onClick={onSnap} className="flex h-[45px] items-center justify-center gap-2 rounded-full font-display text-[17px] font-bold text-[#0b1a02] transition-[filter] hover:brightness-105" style={{ background: "linear-gradient(90deg,#8cff3d,#c7ff4a)", boxShadow: "0 0 0 1px rgba(166,255,0,0.5), 0 0 20px rgba(166,255,0,0.25)" }}>
          <Camera className="h-5 w-5" /> Snap
        </button>
        <button type="button" onClick={onPreview} className="flex h-[45px] items-center justify-center gap-2 rounded-full bg-[#14104a] font-display text-[17px] font-medium text-[#a99bff] hover:bg-[#1a1560]">
          <Link2 className="h-[18px] w-[18px]" /> Preview
        </button>
      </div>
    </aside>
  );
}
