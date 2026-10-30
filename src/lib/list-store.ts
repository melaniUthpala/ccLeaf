// Tiny "list of strings saved in localStorage" store (used for pins and favourites).
import { useCallback, useMemo, useSyncExternalStore } from "react";

export function createListStore(key: string) {
  const listeners = new Set<() => void>();

  const readRaw = (): string => {
    try {
      return localStorage.getItem(key) ?? "[]";
    } catch {
      return "[]";
    }
  };
  const parse = (raw: string): string[] => {
    try {
      const v = JSON.parse(raw);
      return Array.isArray(v) ? v.filter((x) => typeof x === "string") : [];
    } catch {
      return [];
    }
  };
  const write = (next: string[]) => {
    try {
      localStorage.setItem(key, JSON.stringify(next));
    } catch {
      /* storage blocked: ignore */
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

  return function useList() {
    const raw = useSyncExternalStore(subscribe, readRaw, () => "[]");
    const items = useMemo(() => parse(raw), [raw]);
    const has = useCallback((v: string) => items.includes(v), [items]);
    const toggle = useCallback((v: string) => {
      const cur = parse(readRaw());
      write(cur.includes(v) ? cur.filter((x) => x !== v) : [...cur, v]);
    }, []);
    const add = useCallback((v: string) => {
      const cur = parse(readRaw());
      if (!cur.includes(v)) write([...cur, v]);
    }, []);
    const remove = useCallback((v: string) => {
      write(parse(readRaw()).filter((x) => x !== v));
    }, []);
    return { items, has, toggle, add, remove };
  };
}
