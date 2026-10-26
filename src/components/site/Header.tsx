import { useState } from "react";
import { X, Menu } from "lucide-react";
import { Logo } from "@/components/site/Logo";
import { Link } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { brand } from "@/data/site";

export function Header() {
  const [showBanner, setShowBanner] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <div className="site-header">
      {showBanner && (
        <div className="relative flex h-9 items-center justify-center gap-2 bg-lime text-sm font-semibold text-lime-foreground">
          {brand.banner}
          <span className="rounded bg-pink px-1.5 py-0.5 text-[10px] text-pink-foreground">{brand.bannerBadge}</span>
          <Button variant="ghost" size="icon" aria-label="Close banner" onClick={() => setShowBanner(false)} className="absolute right-2 h-7 w-7 hover:bg-lime-foreground/10">
            <X className="h-5 w-5" />
          </Button>
        </div>
      )}
      <header className="border-b border-border bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
          <div className="flex items-center gap-8">
            <Link to="/" className="flex items-center gap-1.5 font-display text-xl font-bold" onClick={() => setMenuOpen(false)}>
              <Logo className="h-7 w-auto text-primary" /> {brand.name}
            </Link>
            <nav className="hidden gap-6 text-muted-foreground md:flex">
              <Link to="/discover" activeProps={{ className: "text-foreground" }} className="hover:text-foreground">Animations</Link>
              <Link to="/faq" activeProps={{ className: "text-foreground" }} className="hover:text-foreground">FAQ</Link>
              <Link to="/plans" activeProps={{ className: "text-foreground" }} className="hover:text-foreground">Pricing</Link>
            </nav>
          </div>
          <div className="flex items-center gap-5">
            <Link to="/login" className="hidden text-muted-foreground hover:text-foreground sm:block">Log in</Link>
            <Button asChild className="btn-primary"><Link to="/register">Try for free</Link></Button>
            <Button variant="ghost" size="icon" className="md:hidden" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</Button>
          </div>
        </div>
        {menuOpen && <nav className="flex flex-col gap-4 border-t border-border px-6 py-5 md:hidden">{[{to:"/discover",label:"Animations"},{to:"/faq",label:"FAQ"},{to:"/plans",label:"Pricing"},{to:"/login",label:"Log in"}].map(item => <Link key={item.to} to={item.to} onClick={() => setMenuOpen(false)}>{item.label}</Link>)}</nav>}
      </header>
    </div>
  );
}
