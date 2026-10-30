import { Link, useNavigate } from "@tanstack/react-router";
import { BadgeCheck, ChevronRight, LogOut, SlidersHorizontal, User as UserIcon } from "lucide-react";
import { GetStartedButton } from "@/components/app/GetStartedButton";
import { useAppUi } from "@/components/app/ui-context";
import { signOut, type User } from "@/lib/auth";

const item =
  "flex h-[37px] w-full items-center gap-3 rounded-lg px-[15px] text-left text-[14px] text-[#c9cad1] transition-colors hover:bg-white/[0.06] hover:text-white";

/** Dropdown under the avatar: Profile, Preferences, Subscription, Sign out. */
export function UserMenu({ user, onClose }: { user: User; onClose: () => void }) {
  const navigate = useNavigate();
  const { notify } = useAppUi();

  const handleSignOut = async () => {
    onClose();
    // go to the home page first, then clear the session (so the guard in /app never fires)
    await navigate({ to: "/" });
    signOut();
  };

  return (
    <div
      role="menu"
      aria-label="Account menu"
      className="absolute right-[6px] top-[calc(100%+11px)] z-50 w-[298px] rounded-[20px] border border-[#26272c] bg-black p-[5px] pb-2 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
    >
      <div className="flex h-16 items-center gap-[10px] rounded-2xl bg-[#0a0a0d] px-[14px]">
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#f06a0c] text-[15px] font-medium text-white">{user.initial}</span>
        <div className="min-w-0">
          <p className="truncate font-display text-[13px] font-bold leading-tight text-white">{user.name}</p>
          <p className="mt-0.5 truncate text-[13px] leading-tight text-[#6b6e78]">{user.handle}</p>
        </div>
      </div>

      <div className="px-[10px]">
        <div className="flex h-[38px] items-center justify-end px-3 text-[#6b6e78]" aria-hidden="true">
          <ChevronRight className="h-4 w-4" />
        </div>
        <div className="h-[3px] rounded-full bg-[#1b1b20]" />

        <div className="mt-3">
          <GetStartedButton onNavigate={onClose} />
        </div>

        <div className="mt-2 flex flex-col gap-px">
          <button type="button" role="menuitem" className={item} onClick={() => { onClose(); notify("Profile is not part of this demo yet."); }}>
            <UserIcon className="h-4 w-4 text-[#8b8e9b]" /> Profile
          </button>
          <button type="button" role="menuitem" className={item} onClick={() => { onClose(); notify("Preferences are not part of this demo yet."); }}>
            <SlidersHorizontal className="h-4 w-4 text-[#8b8e9b]" /> Preferences
          </button>
          <Link to="/app/plans" role="menuitem" className={item} onClick={onClose}>
            <BadgeCheck className="h-4 w-4 text-[#8b8e9b]" /> Subscription
          </Link>
        </div>

        <div className="my-2 h-[3px] rounded-full bg-[#1b1b20]" />
        <button type="button" role="menuitem" onClick={handleSignOut} className={`${item} text-[#5a5c65] hover:text-white`}>
          <LogOut className="h-4 w-4" /> Sign out
        </button>
      </div>
    </div>
  );
}
