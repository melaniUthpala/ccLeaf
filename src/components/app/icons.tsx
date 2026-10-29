import { useId } from "react";
import { Logo } from "@/components/site/Logo";

type P = { className?: string };

/** Purple rounded square with the white leaf, used as the app logo. */
export function AppLogoTile({ className = "h-6 w-6" }: P) {
  return (
    <span
      className={`grid shrink-0 place-items-center rounded-lg ${className}`}
      style={{ background: "linear-gradient(145deg, #7a5cff 0%, #5b3df5 100%)" }}
    >
      <Logo className="h-[62%] w-auto text-white" />
    </span>
  );
}

/** "Motion" tab icon: four-point sparkle with a pink / purple / cyan gradient. */
export function MotionIcon({ className = "h-5 w-5" }: P) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#ff5ec4" />
          <stop offset="0.5" stopColor="#8b5cff" />
          <stop offset="1" stopColor="#3bd9ff" />
        </linearGradient>
      </defs>
      <path
        fill={`url(#${id})`}
        d="M3 4.5c3.4.4 5.8 2.6 7.2 6.2L12 12l-1.8 1.3C8.8 16.9 6.4 19.1 3 19.5c1.1-2.6 1.6-5.2 0-7.5C4.6 9.7 4.1 7.1 3 4.5zm18 0c-1.1 2.6-1.6 5.2 0 7.5-1.6 2.3-1.1 4.9 0 7.5-3.4-.4-5.8-2.6-7.2-6.2L12 12l1.8-1.3C15.2 7.1 17.6 4.9 21 4.5z"
      />
    </svg>
  );
}

/** "Vault" tab icon (grey V). */
export function VaultIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M2.5 4.5h6.2L12 10.3l3.3-5.8h6.2L12 21z" strokeLinejoin="round" />
    </svg>
  );
}

/** "All animations" sidebar icon: circle crossed by two curves. */
export function AllAnimationsIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
      <circle cx="12" cy="12" r="9.5" />
      <path d="M5.4 5.4c4.4 3.2 8.2 7.1 13.2 13.2" />
      <path d="M18.6 5.4c-4.4 3.2-8.2 7.1-13.2 13.2" />
    </svg>
  );
}

/** 3x3 dots (apps menu button). */
export function DotsGridIcon({ className = "h-[18px] w-[18px]" }: P) {
  const d = [5, 12, 19];
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      {d.flatMap((y) => d.map((x) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.7" />))}
    </svg>
  );
}

/** Play triangle used on the green "Get Started" button. */
export function PlayTriangle({ className = "h-5 w-5" }: P) {
  const id = useId();
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#b6ff5c" />
          <stop offset="1" stopColor="#5fd11a" />
        </linearGradient>
      </defs>
      <path fill={`url(#${id})`} stroke={`url(#${id})`} strokeWidth="2.5" strokeLinejoin="round" d="M5 4l15 8-15 8z" />
    </svg>
  );
}

export function DiscordIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M20.317 4.37a19.79 19.79 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.74 19.74 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028c.462-.63.874-1.295 1.226-1.994a.076.076 0 0 0-.041-.106 13.1 13.1 0 0 1-1.872-.892.077.077 0 0 1-.008-.128c.126-.094.252-.192.372-.292a.074.074 0 0 1 .078-.01c3.928 1.793 8.18 1.793 12.062 0a.074.074 0 0 1 .079.009c.12.1.246.198.373.293a.077.077 0 0 1-.007.128 12.3 12.3 0 0 1-1.873.891.076.076 0 0 0-.04.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.84 19.84 0 0 0 6.002-3.03.077.077 0 0 0 .031-.055c.5-5.177-.838-9.674-3.549-13.66a.06.06 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.095 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419s.955-2.419 2.157-2.419c1.21 0 2.176 1.095 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
    </svg>
  );
}

export function YouTubeIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2C.5 9.1.5 12 .5 12s0 2.9.5 4.8a3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-4.8.5-4.8s0-2.9-.5-4.8zM9.7 15.6V8.4l6.2 3.6-6.2 3.6z" />
    </svg>
  );
}

export function XIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

export function InstagramIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function BlueskyIcon({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true">
      <path d="M5.2 3.6C7.6 5.4 10.2 9 11.2 10.9c1-1.9 3.6-5.5 6-7.3 1.7-1.3 4.5-2.3 4.5.9 0 .6-.4 5.4-.6 6.2-.8 2.7-3.5 3.4-5.9 3 4.2.7 5.3 3.1 3 5.4-4.4 4.5-6.3-1.1-6.8-2.5-.1-.3-.1-.4-.2-.4s-.1.1-.2.4c-.5 1.4-2.4 7-6.8 2.5-2.3-2.3-1.2-4.7 3-5.4-2.4.4-5.1-.3-5.9-3-.2-.8-.6-5.6-.6-6.2 0-3.2 2.8-2.2 4.5-.9z" />
    </svg>
  );
}

/** Small hexagon-V logo used in the footer "vault" strip. */
export function VaultLogo({ className = "h-5 w-5" }: P) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
      <path d="M12 1.8l8.6 5v10.4l-8.6 5-8.6-5V6.8z" stroke="#22d3ee" strokeWidth="2" strokeLinejoin="round" fill="#0b3b4a" />
      <path d="M7 8.5h2.4l2.6 4.6 2.6-4.6H17l-5 8.6z" fill="#22d3ee" />
    </svg>
  );
}
