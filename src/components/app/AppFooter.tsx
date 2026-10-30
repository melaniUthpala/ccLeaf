import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { BlueskyIcon, DiscordIcon, InstagramIcon, VaultLogo, XIcon, YouTubeIcon } from "@/components/app/icons";
import { Logo } from "@/components/site/Logo";
import { brand } from "@/data/site";
import joinBanner from "@/assets/join-banner.webp";

const linkClass = "text-[16px] text-[#a9b3d1] transition-colors hover:text-white";

/**
 * Bottom part of the dashboard pricing page (/app/plans).
 * Differs from the public site footer: "Join 15,000+" banner with a purple
 * "Get Started" button, a Discord block, a flat link cloud and a Vault strip.
 */
export function AppFooter() {
  return (
    <footer className="bg-black pb-10 pt-6 text-white">
      {/* banner (everything inside scales with the banner width, like the public footer) */}
      <div className="px-5">
        <div style={{ width: "min(777px, 100% - 108px)", minWidth: 300, marginInline: "auto", containerType: "inline-size" }}>
          <div className="group relative flex items-center overflow-hidden" style={{ aspectRatio: "829 / 227", borderRadius: "6.75cqw", background: "#fbf6ea" }}>
            <img src={joinBanner} alt="" className="pointer-events-none absolute inset-0 h-full w-full select-none object-cover transition-transform duration-500 ease-out group-hover:scale-105" />
            <div className="relative" style={{ paddingLeft: "6.9cqw" }}>
              <h2 className="font-display font-bold leading-tight" style={{ fontSize: "3.9cqw", color: "#111" }}>Join 15,000+ Creators</h2>
              <p style={{ fontSize: "2.2cqw", marginTop: "1.2cqw", color: "#1c1c1c" }}>Fully Customisable Drag &amp; Drop Animations.</p>
              <Link
                to="/app"
                className="flex items-center justify-center font-bold text-white transition-[filter] hover:brightness-110"
                style={{
                  marginTop: "2.4cqw",
                  height: "max(5.2cqw, 28px)",
                  width: "max(34cqw, 132px)",
                  borderRadius: 999,
                  fontSize: "max(2.05cqw, 10.5px)",
                  gap: "1cqw",
                  background: "linear-gradient(180deg, #6d4aff 0%, #4f33e0 100%)",
                  boxShadow: "inset 0 0 0 1px rgba(255,255,255,0.18)",
                }}
              >
                Get Started <ArrowRight style={{ width: "max(2.2cqw, 11px)", height: "max(2.2cqw, 11px)" }} />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* link area */}
      <div className="mx-auto mt-[110px] grid max-w-[1296px] gap-x-10 gap-y-12 px-6 lg:grid-cols-[1fr_auto_1fr] lg:items-start">
        {/* left: brand + socials */}
        <div className="order-2 lg:order-1 lg:pt-[52px]">
          <Link to="/app" className="inline-flex items-center gap-1.5 font-display text-[24px] font-bold">
            <Logo className="h-8 w-auto text-[#7a5cff]" />
            {brand.name}
            <span className="ml-1 text-[14px] font-normal text-[#a9b3d1]">©</span>
          </Link>
          <div className="mt-5 flex items-center gap-[22px] text-[#a9b3d1]">
            <a href="https://youtube.com" target="_blank" rel="noreferrer" aria-label="YouTube" className="hover:text-white"><YouTubeIcon /></a>
            <a href="https://x.com" target="_blank" rel="noreferrer" aria-label="X" className="hover:text-white"><XIcon className="h-[18px] w-[18px]" /></a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" aria-label="Discord" className="hover:text-white"><DiscordIcon /></a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-white"><InstagramIcon /></a>
            <a href="https://bsky.app" target="_blank" rel="noreferrer" aria-label="Bluesky" className="hover:text-white"><BlueskyIcon className="h-[18px] w-[18px]" /></a>
          </div>
        </div>

        {/* centre: community + links + vault */}
        <div className="order-1 flex flex-col items-center text-center lg:order-2">
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-3 text-left">
              <DiscordIcon className="h-10 w-10 text-white" />
              <div>
                <p className="font-display text-[16px] font-bold leading-tight">Join the Community</p>
                <p className="mt-1 max-w-[230px] text-[12px] leading-snug text-[#a9b3d1]">Connect, share tips, and grow your content with our creator community.</p>
              </div>
            </div>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="grid h-11 place-items-center rounded-full bg-white px-6 text-[14px] font-bold text-black transition-transform hover:scale-[1.03]">
              Join Discord
            </a>
          </div>

          <nav aria-label="Footer" className="mt-10 flex max-w-[640px] flex-wrap justify-center gap-x-[36px] gap-y-[10px]">
            <Link to="/status" className={linkClass}>Status</Link>
            <Link to="/app/animations" className={linkClass}>Animations</Link>
            <Link to="/resources/$page" params={{ page: "blog" }} className={linkClass}>Resources</Link>
            <Link to="/resources/$page" params={{ page: "updates" }} className={linkClass}>Updates</Link>
            <Link to="/app" className={linkClass}>Account</Link>
            <Link to="/app/plans" className={linkClass}>Pricing</Link>
            <Link to="/contact" className={linkClass}>Support</Link>
            <Link to="/affiliates" className={linkClass}>Affiliate Partnership</Link>
            <Link to="/resources/$page" params={{ page: "how-it-works" }} className={linkClass}>Tutorials</Link>
            <Link to="/contact" className={linkClass}>Contact</Link>
            <Link to="/app/collections" className={linkClass}>Collection</Link>
          </nav>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <span className="flex items-center gap-2 font-display text-[18px] font-bold text-[#22d3ee]">
              <VaultLogo className="h-6 w-6" /> vault
            </span>
            <span className="text-[13px] font-bold">10,000+ Free Editing Assets</span>
            <span className="grid h-8 cursor-default place-items-center rounded-full px-4 text-[12px] font-bold text-black" style={{ background: "linear-gradient(180deg,#22e3ff,#00b8ff)" }} title="Coming soon">
              Use For Free
            </span>
          </div>
        </div>

        {/* right: legal */}
        <nav aria-label="Legal" className="order-3 flex flex-col gap-[14px] lg:items-end lg:pt-[28px] lg:text-right">
          <Link to="/resources/$page" params={{ page: "knowledge-base" }} className={linkClass}>Help Center</Link>
          <Link to="/legal/$policy" params={{ policy: "refund-policy" }} className={linkClass}>Refund Policy</Link>
          <Link to="/legal/$policy" params={{ policy: "privacy-policy" }} className={linkClass}>Privacy Policy</Link>
          <Link to="/legal/$policy" params={{ policy: "terms" }} className={linkClass}>Terms &amp; Conditions</Link>
        </nav>
      </div>

      <p className="mt-[150px] text-center text-[14px] text-[#a9b3d1]">© {new Date().getFullYear()} {brand.name}. All rights reserved.</p>
    </footer>
  );
}
