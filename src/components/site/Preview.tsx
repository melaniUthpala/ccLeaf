import { useState } from "react";
import { Play, Pause, RotateCcw, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cards } from "@/data/site";

export function Preview({ image = cards[3], initialTitle = "MAKE IT YOURS", onClose }: { image?: string; initialTitle?: string; onClose?: () => void }) {
  const [title, setTitle] = useState(initialTitle);
  const [color, setColor] = useState("lime");
  const [playing, setPlaying] = useState(true);
  return <div className="editor-shell">
    <div className="flex items-center justify-between border-b border-border px-4 py-3"><span className="font-display text-sm font-bold">ccLeaf · Animation preview</span>{onClose && <Button variant="ghost" size="icon" aria-label="Close preview" onClick={onClose}><X /></Button>}</div>
    <div className="grid md:grid-cols-[1fr_240px]">
      <div className="min-w-0 p-4"><div className="preview-stage"><img src={image} width={992} height={672} alt="Motion graphics preview" loading="lazy" /><strong className={`preview-title tone-${color} ${playing ? "preview-playing" : ""}`}>{title}</strong></div>
        <div className="mt-3 flex items-center gap-2"><Button variant="ghost" size="icon" aria-label={playing ? "Pause preview" : "Play preview"} onClick={() => setPlaying(!playing)}>{playing ? <Pause /> : <Play />}</Button><Button variant="ghost" size="icon" aria-label="Reset preview" onClick={() => { setTitle(initialTitle); setColor("lime"); setPlaying(true); }}><RotateCcw /></Button><div className="timeline flex-1"><span /></div><span className="text-xs text-muted-foreground">00:05 / 00:09</span></div>
      </div>
      <div className="border-t border-border p-5 md:border-l md:border-t-0"><p className="text-xs font-bold uppercase text-muted-foreground">Customize</p><label htmlFor={`title-${onClose ? "modal" : "inline"}`} className="mt-6 block text-sm">Title text</label><input id={`title-${onClose ? "modal" : "inline"}`} className="field mt-2" value={title} maxLength={45} onChange={e => setTitle(e.target.value)} /><p className="mt-5 text-sm">Accent color</p><div className="mt-3 flex gap-3">{["lime", "cyan", "pink", "primary"].map(c => <Button key={c} variant="ghost" aria-label={`${c} accent`} aria-pressed={color === c} onClick={() => setColor(c)} className={`swatch swatch-${c} ${color === c ? "swatch-selected" : ""}`} />)}</div><p className="mt-6 text-xs text-muted-foreground">Media</p><img src={image} width={992} height={672} alt="Selected media" className="mt-2 aspect-video w-full rounded-md object-cover" loading="lazy" /></div>
    </div>
  </div>;
}