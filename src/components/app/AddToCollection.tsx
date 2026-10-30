import { useEffect, useRef, useState, type FormEvent } from "react";
import { Check, Plus } from "lucide-react";
import { useAppUi } from "@/components/app/ui-context";
import type { Animation } from "@/data/animations";
import { useCollectionItems, useUserCollections } from "@/lib/collections";

/** Small popup under the "+" button on a card: tick the collections this animation belongs to. */
export function AddToCollectionMenu({ item, onClose }: { item: Animation; onClose: () => void }) {
  const { names, add } = useUserCollections();
  const { has, toggle, idsOf } = useCollectionItems();
  const { notify } = useAppUi();
  const [newName, setNewName] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // clicks on the "+" button itself (the menu's parent) are handled by the button
    const onDown = (e: MouseEvent) => ref.current?.parentElement && !ref.current.parentElement.contains(e.target as Node) && onClose();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const toggleIn = (name: string) => {
    const added = toggle(name, item.id);
    notify(added ? `Added to "${name}".` : `Removed from "${name}".`);
  };

  const createAndAdd = (e: FormEvent) => {
    e.preventDefault();
    const v = newName.trim();
    if (!v) return;
    const existing = names.find((n) => n.toLowerCase() === v.toLowerCase());
    const name = existing ?? v;
    if (!existing) add(name);
    if (!has(name, item.id)) toggle(name, item.id);
    notify(`Added to "${name}".`);
    setNewName("");
    onClose();
  };

  return (
    <div ref={ref} role="dialog" aria-label="Add to collection" className="absolute right-9 top-0 z-30 w-[230px] rounded-xl border border-[#26272c] bg-[#0b0b0e] p-2 shadow-[0_18px_40px_rgba(0,0,0,0.7)]">
      <p className="px-2 pb-1 pt-1 text-[12px] font-bold uppercase tracking-wide text-[#6b6e78]">Add to collection</p>
      {names.length === 0 ? (
        <p className="px-2 py-2 text-[13px] text-[#8b8e9b]">You have no collections yet. Create one below.</p>
      ) : (
        <ul className="max-h-[170px] overflow-y-auto app-scroll">
          {names.map((name) => {
            const on = has(name, item.id);
            return (
              <li key={name}>
                <button type="button" onClick={() => toggleIn(name)} aria-pressed={on} className="flex w-full items-center gap-2 rounded-lg px-2 py-[7px] text-left text-[14px] text-[#c9cad1] hover:bg-white/[0.06] hover:text-white">
                  <span className={`grid h-4 w-4 shrink-0 place-items-center rounded-[5px] border ${on ? "border-[#a6ff00] bg-[#a6ff00] text-black" : "border-[#3a3b42]"}`}>{on && <Check className="h-3 w-3" strokeWidth={3} />}</span>
                  <span className="min-w-0 flex-1 truncate">{name}</span>
                  <span className="text-[12px] text-[#6b6e78]">{idsOf(name).length}</span>
                </button>
              </li>
            );
          })}
        </ul>
      )}
      <form onSubmit={createAndAdd} className="mt-1 flex gap-1.5 border-t border-[#1b1b20] pt-2">
        <input value={newName} maxLength={40} onChange={(e) => setNewName(e.target.value)} placeholder="New collection" aria-label="New collection name" className="h-8 min-w-0 flex-1 rounded-lg border border-[#26272c] bg-[#121216] px-2.5 text-[13px] text-white outline-none placeholder:text-[#5c5e66] focus:border-[#4a4b55]" />
        <button type="submit" aria-label="Create and add" className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-white text-black">
          <Plus className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
}
