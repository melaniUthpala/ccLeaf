import { useEffect, useRef, useState, type ReactNode } from "react";
import { Check, ChevronDown } from "lucide-react";

export type DropdownOption<T extends string> = { value: T; label: string };

/** Small text dropdown ("Filter", "For You", "All"). Closes on outside click / Escape. */
export function Dropdown<T extends string>({
  label,
  options,
  value,
  onChange,
  icon,
  triggerClassName = "",
}: {
  label: string;
  options: DropdownOption<T>[];
  value: T;
  onChange: (v: T) => void;
  icon?: ReactNode;
  triggerClassName?: string;
}) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onDown = (e: MouseEvent) => ref.current && !ref.current.contains(e.target as Node) && setOpen(false);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
        className={`flex items-center gap-1.5 text-[15px] font-bold text-white transition-opacity hover:opacity-80 ${triggerClassName}`}
      >
        {icon}
        {label}
        <ChevronDown className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`} />
      </button>
      {open && (
        <ul role="listbox" className="absolute right-0 top-[calc(100%+8px)] z-30 min-w-[170px] rounded-xl border border-[#26272c] bg-[#0b0b0e] p-1 shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
          {options.map((o) => (
            <li key={o.value} role="option" aria-selected={o.value === value}>
              <button
                type="button"
                onClick={() => {
                  onChange(o.value);
                  setOpen(false);
                }}
                className="flex w-full items-center justify-between gap-4 rounded-lg px-3 py-2 text-left text-[14px] text-[#c9cad1] hover:bg-white/[0.06] hover:text-white"
              >
                {o.label}
                {o.value === value && <Check className="h-4 w-4 text-[#a6ff00]" />}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
