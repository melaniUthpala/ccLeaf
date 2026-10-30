import { useCallback, useReducer } from "react";

/** Everything the right-hand "customise" panel can change (demo only: it changes the preview, nothing is rendered). */
export type Settings = {
  titleText: string;
  descText: string;
  titleColor: string;
  descColor: string;
  background: string; // "transparent" or a hex colour
  image: string | null; // object URL of an image chosen by the user
  speed: number; // 0.5 - 2
  scale: number; // 50 - 150 (%)
};

export const defaultSettings: Settings = {
  titleText: "",
  descText: "",
  titleColor: "#ffffff",
  descColor: "#d4d4d8",
  background: "transparent",
  image: null,
  speed: 1,
  scale: 100,
};

type History = { past: Settings[]; present: Settings; future: Settings[] };
type Action =
  | { type: "patch"; patch: Partial<Settings> }
  | { type: "undo" }
  | { type: "redo" }
  | { type: "reset" };

const LIMIT = 50;

function reducer(state: History, action: Action): History {
  switch (action.type) {
    case "patch": {
      const next = { ...state.present, ...action.patch };
      if (JSON.stringify(next) === JSON.stringify(state.present)) return state;
      return { past: [...state.past, state.present].slice(-LIMIT), present: next, future: [] };
    }
    case "undo": {
      if (!state.past.length) return state;
      const prev = state.past[state.past.length - 1];
      return { past: state.past.slice(0, -1), present: prev, future: [state.present, ...state.future] };
    }
    case "redo": {
      if (!state.future.length) return state;
      const [next, ...rest] = state.future;
      return { past: [...state.past, state.present], present: next, future: rest };
    }
    case "reset":
      return JSON.stringify(state.present) === JSON.stringify(defaultSettings)
        ? state
        : { past: [...state.past, state.present].slice(-LIMIT), present: defaultSettings, future: [] };
  }
}

/** Settings with undo / redo / reset. */
export function useSettings() {
  const [state, dispatch] = useReducer(reducer, { past: [], present: defaultSettings, future: [] });
  const patch = useCallback((p: Partial<Settings>) => dispatch({ type: "patch", patch: p }), []);
  const undo = useCallback(() => dispatch({ type: "undo" }), []);
  const redo = useCallback(() => dispatch({ type: "redo" }), []);
  const reset = useCallback(() => dispatch({ type: "reset" }), []);
  return { settings: state.present, patch, undo, redo, reset, canUndo: state.past.length > 0, canRedo: state.future.length > 0 };
}

export type ExportOptions = {
  resolution: "720p" | "1080p" | "2k" | "4k";
  format: "mp4" | "mov";
  fps: 16 | 24 | 25 | 30 | 60;
  remember: boolean;
};

export const defaultExport: ExportOptions = { resolution: "1080p", format: "mov", fps: 60, remember: false };
