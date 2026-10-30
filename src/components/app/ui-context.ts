import { createContext, useContext } from "react";
import type { Animation } from "@/data/animations";

/** Small helpers every dashboard component can use. */
export type AppUi = {
  /** show a short message at the bottom of the screen (demo placeholders) */
  notify: (message: string) => void;
  /** close the mobile drawer (no-op on desktop) */
  closeDrawer: () => void;
  /** open the "Add to collection" window for an animation */
  openAddToCollection: (item: Animation) => void;
};

export const AppUiContext = createContext<AppUi>({ notify: () => {}, closeDrawer: () => {}, openAddToCollection: () => {} });
export const useAppUi = () => useContext(AppUiContext);
