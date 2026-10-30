// Collections the demo user created, and which animations are inside them.
//   "ccleaf-collections"      -> list of collection names
//   "ccleaf-collection-items" -> { "<name>": ["animation-id", ...] }
import { useCallback, useMemo, useSyncExternalStore } from "react";
import { createListStore } from "@/lib/list-store";

const useNames = createListStore("ccleaf-collections");

export function useUserCollections() {
  const { items, add, remove } = useNames();
  return { names: items, add, remove };
}

/* ---------- which animations are in which collection ---------- */
const ITEMS_KEY = "ccleaf-collection-items";
type ItemMap = Record<string, string[]>;
const listeners = new Set<() => void>();

const readRaw = () => {
  try {
    return localStorage.getItem(ITEMS_KEY) ?? "{}";
  } catch {
    return "{}";
  }
};
const parse = (raw: string): ItemMap => {
  try {
    const v = JSON.parse(raw);
    return v && typeof v === "object" && !Array.isArray(v) ? (v as ItemMap) : {};
  } catch {
    return {};
  }
};
const write = (next: ItemMap) => {
  try {
    localStorage.setItem(ITEMS_KEY, JSON.stringify(next));
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
};
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};

export function useCollectionItems() {
  const raw = useSyncExternalStore(subscribe, readRaw, () => "{}");
  const map = useMemo(() => parse(raw), [raw]);

  const idsOf = useCallback((name: string) => map[name] ?? [], [map]);
  const has = useCallback((name: string, id: string) => (map[name] ?? []).includes(id), [map]);
  /** adds the animation if it is not inside, removes it if it is. Returns true when it was added. */
  const toggle = useCallback((name: string, id: string) => {
    const cur = parse(readRaw());
    const list = cur[name] ?? [];
    const added = !list.includes(id);
    write({ ...cur, [name]: added ? [...list, id] : list.filter((x) => x !== id) });
    return added;
  }, []);
  const clear = useCallback((name: string) => {
    const { [name]: _gone, ...rest } = parse(readRaw());
    write(rest);
  }, []);

  return { idsOf, has, toggle, clear };
}
