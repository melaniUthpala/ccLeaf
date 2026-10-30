// Hearted animations. Saved in localStorage "ccleaf-favs" (list of animation ids).
import { createListStore } from "@/lib/list-store";

const useList = createListStore("ccleaf-favs");

export function useFavs() {
  const { items, has, toggle } = useList();
  return { favs: items, isFav: has, toggle };
}
