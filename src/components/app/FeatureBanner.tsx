import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { Archive } from "lucide-react";
import type { AppCollection } from "@/data/app-collections";

/** Pill chip like "COLLECTIONS | FOR YOU" or "NEW | MOTION GRAPHICS". */
export function BannerChip({ left, right, small = false }: { left: string; right: string; small?: boolean }) {
  return (
    <span className="inline-flex -skew-x-6 items-stretch overflow-hidden rounded-[5px] font-extrabold italic leading-none">
      <span className="bg-[#a6ff00] px-2.5 py-[6px] text-[12px] text-black">{left}</span>
      <span className={`bg-[#ff2d9b] px-2 py-[6px] text-white ${small ? "text-[10px]" : "text-[12px]"} flex items-center`}>{right}</span>
    </span>
  );
}

/**
 * Big dotted banner: text + pink button on the left, one featured collection card on the right.
 * Used on the For you page and on the New Drops page.
 */
export function FeatureBanner({
  chip,
  heading,
  uppercase = false,
  text,
  cta,
  collection,
  collectionIcon,
  columns = "lg:grid-cols-[44fr_56fr]",
  className = "",
}: {
  chip: ReactNode;
  heading: string;
  uppercase?: boolean;
  text: string;
  cta: { label: string; to: "/app/collections" | "/app/animations" };
  collection: AppCollection;
  collectionIcon?: ReactNode;
  columns?: string;
  className?: string;
}) {
  return (
    <section
      className={`relative overflow-hidden rounded-[24px] border border-[#24203a] px-[clamp(18px,4vw,50px)] py-[25px] ${className}`}
      style={{
        background:
          "radial-gradient(rgba(255,255,255,0.09) 1px, transparent 1px) 0 0 / 7px 7px, radial-gradient(110% 80% at 15% 105%, rgba(110,40,220,0.38) 0%, transparent 60%), #0c0a16",
      }}
    >
      <div className={`relative grid items-center gap-8 ${columns}`}>
        <div className="lg:pr-2">
          {chip}
          <h2 className={`mt-4 font-display text-[clamp(26px,2.9vw,36px)] font-extrabold leading-[1.15] tracking-[-0.01em] text-white ${uppercase ? "uppercase" : ""}`}>{heading}</h2>
          <p className="mt-3 max-w-[420px] text-[15px] leading-snug text-[#8b8e9b]">{text}</p>
          <Link
            to={cta.to}
            className="mt-6 flex h-[45px] w-full max-w-[397px] items-center justify-center gap-2 rounded-xl font-display text-[16px] font-bold text-white transition-[filter] hover:brightness-110"
            style={{ background: "linear-gradient(180deg,#ff4fc8,#ff1fa8)", boxShadow: "0 4px 0 #b3007a, 0 10px 22px rgba(255,31,168,0.28)" }}
          >
            <Archive className="h-[18px] w-[18px]" /> {cta.label}
          </Link>
        </div>

        <div className="rounded-[24px] bg-[#101012] p-3">
          <img src={collection.image} alt={collection.name} className="aspect-[861/512] w-full rounded-2xl object-cover" draggable={false} />
          <div className="flex items-center justify-between px-2 pb-1 pt-3 text-[17px] text-[#b8bac4]">
            <span className="flex min-w-0 items-center gap-3">
              {collectionIcon ?? (
                <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" fill="#4cd6ff" aria-hidden="true">
                  <path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" />
                </svg>
              )}
              <span className="truncate">{collection.name}</span>
            </span>
            <span className="flex shrink-0 items-center gap-2 text-[15px] italic text-[#9a9ca6]">
              <Archive className="h-4 w-4" />
              {collection.count}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
