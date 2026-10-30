import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";

const cls =
  "flex h-[42px] w-[min(262px,100%)] items-center justify-center gap-2 rounded-[14px] border border-[#202127] bg-[#131317] text-[15px] text-[#b8bac4] transition-colors hover:border-[#34353d] hover:text-white";

/** Dark "Show more" button under a grid. Pass onClick to load more here, or to="/app/animations" to go to the full list. */
export function ShowMoreButton({ onClick, to }: { onClick?: () => void; to?: "/app/animations" }) {
  return (
    <div className="mt-6 flex justify-center">
      {to ? (
        <Link to={to} className={cls}>
          <ArrowUpRight className="h-4 w-4" /> Show more
        </Link>
      ) : (
        <button type="button" onClick={onClick} className={cls}>
          <ArrowUpRight className="h-4 w-4" /> Show more
        </button>
      )}
    </div>
  );
}
