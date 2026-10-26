import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Copy, Check, ArrowUpRight, Link2, Gamepad2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";
import { FAQSection } from "@/components/site/FAQSection";
import { pageHead } from "@/lib/page-head";
import { brand } from "@/data/site";

export const Route = createFileRoute("/contact")({
  head: () => pageHead("Contact", `Get help with ${brand.name} templates, plans and your creative workflow.`),
  component: Contact,
});

const card = { borderRadius: 32, border: "1px solid #2a2a2a", background: "#050505", padding: 26 } as const;
const outlineBtn = { height: 38, borderRadius: 12, background: "#0a0a0a", border: "1px solid #2a2a2a", padding: "0 18px", fontSize: 14, fontWeight: 500 } as const;

function Contact() {
  const [ticket, setTicket] = useState(false);
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);
  const email = `contact@${brand.name.toLowerCase()}.com`;
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(email); } catch { /* ignore */ }
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  };
  return (
    <main>
      <section className="section-wrap">
        <div className="text-center">
          <h1 className="page-title" style={{ fontSize: 38 }}>Contact</h1>
          <p className="mt-2 text-foreground/80">Get in touch with {brand.name}</p>
        </div>

        <div className="mx-auto mt-10 flex max-w-[900px] flex-col gap-[26px]">
          <article style={card}>
            <Logo className="h-4 w-auto text-white/70" />
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[18px] font-medium">Knowledge base</h2>
                <p className="mt-6 text-[14px] text-muted-foreground">AI-powered search across all docs, tutorials, and guides. Find answers instantly.</p>
              </div>
              <Button asChild variant="secondary" style={outlineBtn}><Link to="/resources/$page" params={{ page: "knowledge-base" }}>Browse docs</Link></Button>
            </div>
          </article>

          <article
            style={{
              borderRadius: 32,
              border: "1.5px solid #2f7a1c",
              background: "linear-gradient(135deg, #0f2d0a 0%, #071a05 60%, #040c03 100%)",
              boxShadow: "0 0 40px rgba(72, 190, 40, 0.18), inset 0 0 30px rgba(72, 190, 40, 0.08)",
              padding: "32px 26px",
            }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <h2 className="font-display text-[18px] font-bold text-lime">Billing Support</h2>
                <p className="mt-0.5 text-[14px] text-muted-foreground">For questions about subscriptions, charges or refunds, contact:</p>
                <p className="mt-2 font-display text-[19px] font-semibold">{email}</p>
              </div>
              <button type="button" onClick={copyEmail} aria-label="Copy email address" className="mt-6 text-white/80 hover:text-white">
                {copied ? <Check className="h-[18px] w-[18px]" /> : <Copy className="h-[18px] w-[18px]" />}
              </button>
            </div>
          </article>

          <article style={card}>
            <Link2 className="h-4 w-4 text-white/70" />
            <div className="mt-6 flex items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[18px] font-medium">Product Support</h2>
                <p className="mt-2 text-[14px] text-muted-foreground">Report a bug or get direct help from the {brand.name} team.</p>
              </div>
              <Button variant="secondary" style={outlineBtn} onClick={() => { setTicket(true); setSent(false); }}>Open ticket</Button>
            </div>
          </article>
        </div>

        <div className="mx-auto mt-6 flex max-w-[900px] items-center justify-between px-3 text-[15px] text-muted-foreground">
          <Link to="/status" className="flex items-center gap-2 hover:text-foreground">
            <span className="h-1.5 w-1.5 rounded-full" style={{ background: "#3ddc4a" }} />
            All systems operational
          </Link>
          <div className="flex items-center gap-6">
            <Link to="/resources/$page" params={{ page: "updates" }} className="flex items-center gap-1.5 hover:text-foreground"><ArrowUpRight className="h-4 w-4" />Updates</Link>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-foreground"><Gamepad2 className="h-4 w-4" />Discord</a>
          </div>
        </div>

        {ticket && <form className="mx-auto mt-10 max-w-2xl space-y-5" onSubmit={e => {e.preventDefault();setSent(true);}}><h2 className="section-title">Support request</h2><label className="block text-sm">Email<input type="email" required className="field mt-2" placeholder="you@example.com" /></label><label className="block text-sm">Topic<select className="field mt-2"><option>Product support</option><option>Billing question</option><option>Animation request</option></select></label><label className="block text-sm">Message<textarea required className="field mt-2 min-h-32" /></label><Button type="submit">Submit request</Button>{sent && <p role="status" className="text-sm text-cyan">Demo request received locally. No message was sent to a support team.</p>}</form>}
      </section>
      <FAQSection />
    </main>
  );
}