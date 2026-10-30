import type { AnimKind } from "@/data/animations";

/** Small icon in front of an animation title: green play, cyan sparkle, pink bolt. */
export function KindIcon({ kind, className = "h-4 w-4" }: { kind: AnimKind; className?: string }) {
  if (kind === "star")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#4cd6ff" aria-hidden="true">
        <path d="M12 1.5l2.6 7.9L22.5 12l-7.9 2.6L12 22.5l-2.6-7.9L1.5 12l7.9-2.6z" />
      </svg>
    );
  if (kind === "bolt")
    return (
      <svg viewBox="0 0 24 24" className={className} fill="#ff6ad5" stroke="#ff6ad5" strokeWidth="1.5" strokeLinejoin="round" aria-hidden="true">
        <path d="M13.5 2L4.5 13.5h6l-1.5 8.5 9-11.5h-6z" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={className} fill="#7ddc3a" stroke="#7ddc3a" strokeWidth="3" strokeLinejoin="round" aria-hidden="true">
      <path d="M6.5 4.5l13 7.5-13 7.5z" />
    </svg>
  );
}
