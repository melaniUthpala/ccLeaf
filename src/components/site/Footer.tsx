import { brand } from "@/data/site";
import joinBanner from "@/assets/join-banner.webp";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";

export function Footer() {
  return (
    <>
      <section className="px-5 pb-16 pt-6">
        {/* the whole banner scales with its width (cqw units), so it looks the same on phone and desktop */}
        <div style={{ width: "min(829px, 100% - 108px)", marginInline: "auto", containerType: "inline-size" }}>
          <div className="group relative flex items-center overflow-hidden" style={{ aspectRatio: "829 / 227", borderRadius: "6.75cqw", background: "#fbf6ea" }}>
            <img src={joinBanner} alt="" className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
            <div className="relative" style={{ paddingLeft: "6.9cqw" }}>
              <h2 className="font-display font-bold leading-tight" style={{ fontSize: "3.9cqw", color: "#111" }}>Join 50,000+ Creators</h2>
              <p style={{ fontSize: "2.2cqw", marginTop: "1.2cqw", color: "#1c1c1c" }}>Fully Customisable Drag &amp; Drop Animations.</p>
              <Button
                asChild
                size="lg"
                className="btn-primary"
                style={{ marginTop: "2.4cqw", height: "max(6cqw, 30px)", width: "max(26.5cqw, 118px)", borderRadius: "max(1.7cqw, 10px)", fontSize: "max(2.05cqw, 10.5px)", fontWeight: 700, padding: 0 }}
              >
                <Link to="/register">Create free account</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
      <footer className="border-t border-border text-sm text-muted-foreground">
        <div className="section-wrap grid grid-cols-2 gap-x-6 gap-y-10 py-14 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <Link to="/" className="col-span-2 flex items-start gap-2 font-display text-xl font-bold text-foreground lg:col-span-1"><Logo className="h-9 w-auto text-white" />{brand.name}</Link>
          <div className="footer-links"><h3>Product</h3><Link to="/discover">Animations</Link><Link to="/features">Features</Link><Link to="/plans">Pricing</Link><Link to="/discover">App</Link></div>
          <div className="footer-links"><h3>Resources</h3><Link to="/resources/$page" params={{page:"blog"}}>Blog</Link><Link to="/resources/$page" params={{page:"how-it-works"}}>How it works</Link><Link to="/resources/$page" params={{page:"knowledge-base"}}>Knowledge Base</Link></div>
          <div className="footer-links"><h3>Use cases</h3>{[{name:"SaaS",slug:"saas-intro"},{name:"Gaming",slug:"gaming"},{name:"Documentary",slug:"documentary"},{name:"Challenges",slug:"challenges"},{name:"Reminders",slug:"reminders"},{name:"Tech",slug:"tech"}].map(c => <Link key={c.slug} to="/c/$category" params={{category:c.slug}}>{c.name}</Link>)}</div>
          <div className="footer-links"><h3>Company</h3><Link to="/about">About us</Link><Link to="/contact">Contact us</Link><Link to="/resources/$page" params={{page:"updates"}}>Updates</Link><Link to="/status">Status</Link><Link to="/affiliates">Affiliate</Link></div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-5 border-t border-border px-6 py-7"><span>© {new Date().getFullYear()} {brand.name} – learning project, not affiliated with ccleaf.com</span><div className="flex flex-wrap gap-5"><Link to="/legal/$policy" params={{policy:"privacy-policy"}}>Privacy</Link><Link to="/legal/$policy" params={{policy:"refund-policy"}}>Refund</Link><Link to="/legal/$policy" params={{policy:"terms"}}>Terms</Link><Link to="/resources/$page" params={{page:"knowledge-base"}}>Help Center</Link></div></div>
      </footer>
    </>
  );
}