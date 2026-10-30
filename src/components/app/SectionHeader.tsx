import type { ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import { AllAnimationsIcon } from "@/components/app/icons";

/** Title + grey subtitle on the left, action button on the right. */
export function SectionHeader({ title, subtitle, action }: { title: string; subtitle: string; action?: ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <h2 className="font-display text-[22px] font-bold leading-tight text-white">{title}</h2>
        <p className="mt-1 text-[13px] text-[#8b8e9b]">{subtitle}</p>
      </div>
      {action}
    </div>
  );
}

/** White pill "Browse All" (with the globe icon on some sections, plain on others). */
export function BrowseAllButton({ icon = false }: { icon?: boolean }) {
  return (
    <Link
      to="/app/animations"
      className="flex h-[35px] shrink-0 items-center gap-2 rounded-full bg-white px-[15px] text-[15px] font-medium text-black transition-transform hover:scale-[1.03]"
    >
      {icon && <AllAnimationsIcon className="h-[18px] w-[18px]" />}
      Browse All
    </Link>
  );
}
