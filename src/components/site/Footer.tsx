import { brand } from "@/data/site";
import joinBanner from "@/assets/join-banner.webp";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/site/Logo";

export function Footer() {
  return (
    <>
      <section className="px-5 pb-16 pt-6">
        <div className="group relative mx-auto flex items-center overflow-hidden" style={{ maxWidth: 829, height: 227, borderRadius: 56, background: "#fbf6ea" }}>
          <img src={joinBanner} alt="" className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
          <div className="relative px-6 md:pl-[57px]">
            <h2 className="font-display font-bold leading-tight" style={{ fontSize: 32, color: "#111" }}>Join 50,000+ Creators</h2>
            <p className="mt-3" style={{ fontSize: 18, color: "#1c1c1c" }}>Fully Customisable Drag & Drop Animations.</p>
            <Button asChild size="lg" className="btn-primary mt-6" style={{ height: 50, width: 220, borderRadius: 14, fontSize: 17, fontWeight: 700 }}>
              <Link to="/register">Create free account</Link>
            </Button>
          </div>
        </div>
      </section>
      <footer className="border-t border-border text-sm text-muted-foreground">
        <div className="section-wrap grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr_1fr]">
          <Link to="/" className="flex items-start gap-2 font-display text-xl font-bold text-foreground"><Logo className="h-9 w-auto text-white" />{brand.name}</Link>
          <div className="footer-links"><h3>Product</h3><Link to="/discover">Animations</Link><Link to="/features">Features</Link><Link to="/plans">Pricing</Link><Link to="/discover">App</Link></div>
          <div className="footer-links"><h3>Resources</h3><Link to="/resources/$page" params={{page:"blog"}}>Blog</Link><Link to="/resources/$page" params={{page:"how-it-works"}}>How it works</Link><Link to="/resources/$page" params={{page:"knowledge-base"}}>Knowledge Base</Link></div>
          <div className="footer-links"><h3>Use cases</h3>{[{name:"SaaS",slug:"saas-intro"},{name:"Gaming",slug:"gaming"},{name:"Documentary",slug:"documentary"},{name:"Challenges",slug:"challenges"},{name:"Reminders",slug:"reminders"},{name:"Tech",slug:"tech"}].map(c => <Link key={c.slug} to="/c/$category" params={{category:c.slug}}>{c.name}</Link>)}</div>
          <div className="footer-links"><h3>Company</h3><Link to="/about">About us</Link><Link to="/contact">Contact us</Link><Link to="/resources/$page" params={{page:"updates"}}>Updates</Link><Link to="/status">Status</Link><Link to="/affiliates">Affiliate</Link></div>
        </div>
        <div className="mx-auto flex max-w-7xl flex-wrap justify-between gap-5 border-t border-border px-6 py-7"><span>© {new Date().getFullYear()} {brand.name}</span><div className="flex flex-wrap gap-5"><Link to="/legal/$policy" params={{policy:"privacy-policy"}}>Privacy</Link><Link to="/legal/$policy" params={{policy:"refund-policy"}}>Refund</Link><Link to="/legal/$policy" params={{policy:"terms"}}>Terms</Link><Link to="/resources/$page" params={{page:"knowledge-base"}}>Help Center</Link></div></div>
      </footer>
    </>
  );
}
