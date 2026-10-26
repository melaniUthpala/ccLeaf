import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Plus, Minus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { faqs } from "@/data/content";
import { brand } from "@/data/site";

export function FAQList({ items = faqs.slice(0, 5) }: { items?: typeof faqs }) {
  const [open, setOpen] = useState<string | null>(items[0]?.q ?? null);
  return <div className="faq-list">{items.map(item => <div key={item.q} className="border-b border-border">
    <Button variant="ghost" className="faq-question" aria-expanded={open === item.q} onClick={() => setOpen(open === item.q ? null : item.q)}>
      <span>{item.q}</span>{open === item.q ? <Minus /> : <Plus />}
    </Button>
    {open === item.q && <p className="px-4 pb-6 text-sm leading-relaxed text-muted-foreground">{item.a}</p>}
  </div>)}</div>;
}
export function FAQSection() {
  const [open, setOpen] = useState<string | null>(null);
  const brandText = (text: string) => text.replace(/ccLeaf/g, brand.name);
  return (
    <section className="section-wrap text-center">
      <h2 className="section-title font-bold" style={{ fontSize: 26 }}>Got any questions left?</h2>
      <p className="mt-3 text-muted-foreground">We've answered the most frequently asked questions</p>
      <div className="mx-auto mt-7 flex max-w-[800px] flex-col gap-4 text-left">
        {faqs.slice(0, 5).map((item) => {
          const isOpen = open === item.q;
          return (
            <div key={item.q} className="rounded-[18px] border" style={{ borderColor: "#262626", background: "#080808" }}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : item.q)}
                className="flex w-full items-center justify-between gap-4 px-5 py-[18px] text-left text-[16px] font-medium"
              >
                <span>{brandText(item.q)}</span>
                <svg viewBox="0 0 10 8" className={`h-[8px] w-[10px] shrink-0 transition-transform ${isOpen ? "rotate-180" : ""}`} fill="currentColor" aria-hidden="true">
                  <path d="M0 0h10L5 8z" />
                </svg>
              </button>
              {isOpen && <p className="px-5 pb-5 text-[15px] leading-relaxed text-muted-foreground">{brandText(item.a)}</p>}
            </div>
          );
        })}
      </div>
      <p className="mt-11 text-[15px] text-muted-foreground">
        Still wondering? Talk directly to the team{" "}
        <Link to="/contact" className="ml-1 text-foreground underline underline-offset-4">Contact us</Link>
      </p>
    </section>
  );
}