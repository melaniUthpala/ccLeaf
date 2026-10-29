// Dashboard animations (order = order in the original screenshots).
// kind:  "play" = green triangle,  "star" = cyan sparkle,  "bolt" = pink lightning
// Preview videos come from animation-videos.ts (by exact title). No video -> dark pattern placeholder.
import { videoByTitle } from "@/data/animation-videos";

export type AnimKind = "play" | "star" | "bolt";
export type Animation = {
  id: string;
  title: string;
  kind: AnimKind;
  isNew: boolean;
  video?: string;
};

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const a = (title: string, kind: AnimKind, isNew = false): Animation => ({
  id: slug(title),
  title,
  kind,
  isNew,
  video: videoByTitle[title],
});

/** "Animations for you" (For you page) */
export const forYou: Animation[] = [
  a("GTA Weapon Display Overlay", "star", true),
  a("Floating Shiny Image Pop Up", "star"),
  a("Shiny Bouncing Image Pop-Up", "star"),
  a("Pokémon Shiny Found 3D Text", "bolt"),
  a("GTA Cash Counter Overlay", "star", true),
  a("Fullscreen Shaky Tweet Showcase", "bolt"),
  a("Simple Image Overshoot Pop Up", "play"),
  a("Media Stack Pop Up", "star"),
  a("Elastic Bouncy Image Pop-Up", "play"),
  a("3D Mystery Box Pop Up", "star"),
  a("Foggy Glow Retro TV Media Display", "bolt"),
  a("Dreamy Fog Chapter Screen", "bolt"),
];

/** "Trends for you" (For you page) */
export const trends: Animation[] = [
  a("Product Feature Stats Screen", "play"),
  a("Easy Glitched Text", "play"),
  a("Diagonal Split Chapter Intro", "play"),
  a("GPT Astra Cinematic Dark Title Screen", "star"),
  a("Branded Chapter Screen", "star"),
  a("Pokémon Text Overlay", "star"),
  a("Wooden Marker Pointer & Icon", "play"),
  a("Simplified Google Search Trends Graph", "star"),
  a("iMac Screen Apple Product Reveal", "bolt"),
  a("Simple Text Background", "play"),
  a("New iPhone Presentation", "star"),
  a("Advanced Twitch VOD Selector", "bolt"),
];
