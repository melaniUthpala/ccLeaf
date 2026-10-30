// Pinned collections (shown in the dashboard sidebar). Saved in localStorage "ccleaf-pins".
import { createListStore } from "@/lib/list-store";

const useList = createListStore("ccleaf-pins");

/** pins = list of collection titles */
export function usePins() {
  const { items, has, toggle } = useList();
  return { pins: items, isPinned: has, toggle };
}
