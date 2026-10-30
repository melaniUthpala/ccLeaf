import { useState } from "react";
import { CheckCheck } from "lucide-react";
import { Logo } from "@/components/site/Logo";

/** Bell popup: "Unread" / "All" tabs. Demo: there are never any notifications. */
export function NotificationsPopup() {
  const [tab, setTab] = useState<"unread" | "all">("unread");
  const tabs = [
    { id: "unread", label: "Unread" },
    { id: "all", label: "All" },
  ] as const;

  return (
    <div
      role="dialog"
      aria-label="Notifications"
      className="absolute right-0 top-[calc(100%+12px)] z-50 flex w-[min(440px,calc(100vw-16px))] flex-col rounded-[22px] border border-[#26272c] px-5 pt-5 shadow-[0_24px_60px_rgba(0,0,0,0.7)]"
      style={{
        height: "min(548px, calc(100dvh - 80px))",
        background: "radial-gradient(60% 40% at 25% 85%, rgba(255,40,140,0.06), transparent 70%), #000",
      }}
    >
      <div className="flex items-center justify-between">
        <h2 className="font-display text-[18px] font-bold text-white">Notifications</h2>
        <CheckCheck className="h-[18px] w-[18px] text-[#4a4c55]" aria-hidden="true" />
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3" role="tablist">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            role="tab"
            aria-selected={tab === t.id}
            onClick={() => setTab(t.id)}
            className={`border-b-2 pb-[18px] text-center text-[14px] font-bold transition-colors ${
              tab === t.id ? "border-[#6d5cff] text-white" : "border-[#1b1b20] text-[#8b8e9b] hover:text-white"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {/* content sits near the top, like the original */}
      <div className="flex flex-col items-center pt-[41px] text-center">
        <span
          className="grid h-14 w-14 place-items-center rounded-2xl text-[#a6ff00]"
          style={{ background: "linear-gradient(180deg, #1c3a05 0%, #0e2203 100%)", boxShadow: "0 0 0 1px rgba(166,255,0,0.45), 0 0 18px rgba(166,255,0,0.25)" }}
        >
          <Logo className="h-7 w-auto" />
        </span>
        <p className="mt-[15px] font-display text-[17px] font-bold text-white">{tab === "unread" ? "All caught up" : "Nothing here yet"}</p>
        <p className="mt-[14px] max-w-[330px] text-[13px] text-[#9a9ca6]">
          {tab === "unread" ? "No unread notifications — anything new lands here first." : "Your past notifications will show up here."}
        </p>
      </div>
    </div>
  );
}
