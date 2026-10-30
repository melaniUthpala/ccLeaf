import { Link } from "@tanstack/react-router";
import { PlayTriangle } from "@/components/app/icons";

/**
 * The green "Get Started" bar (sidebar bottom + user menu).
 * Left: play icon + label. Right: white pill. Whole bar opens the pricing page.
 */
export function GetStartedButton({ onNavigate, compact = false }: { onNavigate?: () => void; compact?: boolean }) {
  if (compact) {
    return (
      <Link
        to="/app/plans"
        onClick={onNavigate}
        aria-label="Get Started"
        title="Get Started"
        className="get-started grid h-10 w-10 place-items-center rounded-[14px]"
      >
        <PlayTriangle className="h-[18px] w-[18px]" />
      </Link>
    );
  }
  return (
    <Link
      to="/app/plans"
      onClick={onNavigate}
      className="get-started group flex h-[41px] w-full items-center justify-between rounded-[14px] pl-[10px] pr-[9px]"
    >
      <span className="flex items-center gap-[10px] font-display text-[14px] font-bold text-white">
        <PlayTriangle className="h-5 w-5" />
        Get Started
      </span>
      <span className="grid h-6 w-[96px] place-items-center rounded-full bg-white text-[13px] font-medium text-black transition-transform group-hover:scale-[1.03]">
        Get Started
      </span>
    </Link>
  );
}
