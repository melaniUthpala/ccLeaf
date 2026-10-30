import { useEffect, useRef } from "react";
import { Check, Download } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import type { ExportOptions } from "@/components/editor/editor-state";

function Badge() {
  return <span className="rounded-md bg-[#0f2a07] px-2 py-[2px] text-[12px] font-bold text-[#a6ff00]">Most Used</span>;
}

function Radio<T extends string | number>({ value, current, label, badge, onPick }: { value: T; current: T; label: string; badge?: boolean; onPick: (v: T) => void }) {
  const on = value === current;
  return (
    <button type="button" role="radio" aria-checked={on} onClick={() => onPick(value)} className={`flex h-[42px] items-center gap-3 rounded-xl px-4 text-[16px] text-[#c9cad1] transition-colors hover:text-white ${on ? "bg-[#151518] text-white" : ""}`}>
      <span className={`grid h-[18px] w-[18px] place-items-center rounded-full border ${on ? "border-white" : "border-[#4a4b52]"}`}>{on && <span className="h-[10px] w-[10px] rounded-full bg-white" />}</span>
      {label}
      {badge && <Badge />}
    </button>
  );
}

const title = "text-[16px] text-white";

/** Dropdown under the Export button: resolution, format, frame rate. */
export function ExportPopup({ value, onChange, onExport, onClose }: { value: ExportOptions; onChange: (v: ExportOptions) => void; onExport: () => void; onClose: () => void }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDown = (e: MouseEvent) => ref.current?.parentElement && !ref.current.parentElement.contains(e.target as Node) && onClose();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const set = <K extends keyof ExportOptions>(k: K, v: ExportOptions[K]) => onChange({ ...value, [k]: v });

  const format = (id: "mp4" | "mov", name: string, note: string, badge?: boolean) => {
    const on = value.format === id;
    return (
      <button type="button" role="radio" aria-checked={on} onClick={() => set("format", id)} className={`flex flex-1 items-center gap-3 rounded-2xl border p-3 text-left transition-colors ${on ? "border-[#34353d] bg-[#17171a]" : "border-transparent hover:bg-[#101012]"}`}>
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[#101012] text-[#7a5cff]">
          <Logo className="h-6 w-auto" />
        </span>
        <span className="min-w-0 flex-1">
          <span className="flex items-center gap-2 font-display text-[16px] font-bold text-white">
            {name} {badge && <Badge />}
          </span>
          <span className="mt-1 inline-block rounded-md bg-[#1b1b1f] px-2 py-[2px] text-[12px] text-[#b8bac4]">{note}</span>
        </span>
        {on && <Check className="h-5 w-5 shrink-0 text-white" />}
      </button>
    );
  };

  return (
    <div ref={ref} role="dialog" aria-label="Export settings" className="absolute right-0 top-[calc(100%+10px)] z-50 w-[min(570px,calc(100vw-20px))] rounded-[26px] border border-[#222328] bg-black p-5 shadow-[0_30px_80px_rgba(0,0,0,0.85)]">
      <p className={title}>Export Resolution</p>
      <div className="mt-2 flex flex-wrap gap-x-1" role="radiogroup" aria-label="Export resolution">
        <Radio value="720p" current={value.resolution} label="720p" onPick={(v) => set("resolution", v)} />
        <Radio value="1080p" current={value.resolution} label="1080p" badge onPick={(v) => set("resolution", v)} />
        <Radio value="2k" current={value.resolution} label="2K" onPick={(v) => set("resolution", v)} />
        <Radio value="4k" current={value.resolution} label="4K" onPick={(v) => set("resolution", v)} />
      </div>

      <p className={`${title} mt-4`}>Format</p>
      <div className="mt-2 flex flex-wrap gap-2 sm:flex-nowrap" role="radiogroup" aria-label="Format">
        {format("mp4", "MP4", "Black background")}
        {format("mov", "MOV", "Transparent background", true)}
      </div>

      <p className={`${title} mt-4`}>Frame rate</p>
      <div className="mt-2 flex flex-wrap gap-x-1" role="radiogroup" aria-label="Frame rate">
        {([16, 24, 25, 30, 60] as const).map((f) => (
          <Radio key={f} value={f} current={value.fps} label={String(f)} badge={f === 60} onPick={(v) => set("fps", v)} />
        ))}
      </div>

      <p className={`${title} mt-4`}>Remember my export settings</p>
      <div className="mt-2 flex gap-x-1" role="radiogroup" aria-label="Remember my export settings">
        <Radio value="yes" current={value.remember ? "yes" : "no"} label="Yes" onPick={() => set("remember", true)} />
        <Radio value="no" current={value.remember ? "yes" : "no"} label="No" onPick={() => set("remember", false)} />
      </div>

      <button type="button" onClick={onExport} className="mt-5 flex h-[42px] w-full items-center justify-center gap-2 rounded-full font-display text-[16px] font-bold text-white transition-[filter] hover:brightness-110" style={{ background: "linear-gradient(180deg,#5b3df5,#4a2fe0)", boxShadow: "inset 0 1px 0 rgba(255,255,255,0.2)" }}>
        <Download className="h-[17px] w-[17px]" /> Export
      </button>
    </div>
  );
}
