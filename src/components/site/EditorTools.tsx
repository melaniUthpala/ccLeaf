import { editor } from "@/data/site";
import { toolIcons } from "@/data/toolIcons";
import webEditor from "@/assets/web-editor.webp";

export function EditorTools() {
  return (
    <section className="section-wrap text-center">
      <p className="text-sm font-bold uppercase text-pink">{editor.eyebrow}</p>
      <h2 className="mt-2 font-display text-4xl font-bold">{editor.title}</h2>
      <p className="mx-auto mt-3 max-w-xl text-muted-foreground">{editor.description}</p>
      <div className="mx-auto mt-10 max-w-6xl overflow-hidden rounded-2xl border border-border"><img src={webEditor} alt="Web editor preview" loading="lazy" className="block w-full" /></div>
      <h3 className="mt-10 text-sm text-muted-foreground">Works with your setup</h3>
      <div className="marquee-mask mt-6 overflow-hidden" aria-label="Compatible editing tools">
        <div className="tools-track animate-marquee" style={{ animationDuration: "40s" }}>{[0,1].map(copy => <div className="tools-group" key={copy} aria-hidden={copy === 1}>{toolIcons.map(t => <img key={t.name} src={t.src} alt={t.name} title={t.name} width={50} height={50} className="h-[50px] w-[50px] shrink-0 rounded-lg object-cover" />)}</div>)}</div>
      </div>
    </section>
  );
}