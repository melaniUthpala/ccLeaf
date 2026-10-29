// ============================================================
// DEMO AUTH. Any email + any password works. The "session" is just
// the user saved in localStorage under the key "ccleaf-user".
// There is no server, no real account and no password check.
// ============================================================
import { useMemo, useSyncExternalStore } from "react";

export const USER_KEY = "ccleaf-user";

export type User = {
  email: string;
  name: string; // "Melani Uthpala"
  handle: string; // "@melaniuthpala"
  initial: string; // "M"
};

const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());

function readRaw(): string | null {
  try {
    return localStorage.getItem(USER_KEY);
  } catch {
    return null;
  }
}

/** "melani.uthpala@gmail.com" -> name "Melani Uthpala", handle "@melaniuthpala" */
export function userFromEmail(email: string): User {
  const clean = email.trim().toLowerCase();
  const local = clean.split("@")[0] || "creator";
  const words = local.split(/[._\-+\s]+/).filter(Boolean);
  const name = (words.length ? words : ["creator"])
    .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
    .join(" ");
  const handle = "@" + (local.replace(/[^a-z0-9]/g, "") || "creator");
  return { email: clean, name, handle, initial: name.charAt(0).toUpperCase() };
}

function parse(raw: string | null): User | null {
  if (!raw) return null;
  try {
    if (raw.startsWith("{")) {
      const u = JSON.parse(raw) as User;
      return u && u.email ? u : null;
    }
  } catch {
    /* fall through to the legacy format */
  }
  // older format: just the email string
  return raw.includes("@") ? userFromEmail(raw) : null;
}

export function getUser(): User | null {
  if (typeof window === "undefined") return null;
  return parse(readRaw());
}

export function signIn(email: string) {
  try {
    localStorage.setItem(USER_KEY, JSON.stringify(userFromEmail(email)));
  } catch {
    /* storage blocked: demo still continues for this page view */
  }
  emit();
}

export function signOut() {
  try {
    localStorage.removeItem(USER_KEY);
  } catch {
    /* ignore */
  }
  emit();
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
}

/** The signed-in user, or null. Always null on the server and during hydration. */
export function useUser(): User | null {
  const raw = useSyncExternalStore(subscribe, readRaw, () => null);
  return useMemo(() => parse(raw), [raw]);
}

const noopSubscribe = () => () => {};
/** false on the server and while hydrating, true afterwards (so localStorage is safe to trust). */
export function useHydrated(): boolean {
  return useSyncExternalStore(noopSubscribe, () => true, () => false);
}
