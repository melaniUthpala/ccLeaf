// Dashboard animations. Order = order seen in the original screenshots.
// kind:  "play" = green triangle,  "star" = cyan sparkle,  "bolt" = pink lightning
// Preview videos come from animation-videos.ts (by exact title). No video -> dark pattern placeholder.
import { videoByTitle } from "@/data/animation-videos";

export type AnimKind = "play" | "star" | "bolt";
export type Animation = {
  id: string;
  title: string;
  kind: AnimKind;
  isNew: boolean;
  /** small looping clip shown on cards */
  video?: string;
  /** bigger clip used on the editor page (falls back to video) */
  preview?: string;
};

const slug = (t: string) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

// [title, kind, isNew?]   (every animation is listed once; the page lists below pick from here)
const seed: [string, AnimKind, boolean?][] = [
  // ---- "All animations" order
  ["MacBook iMessage Chat Conversation Display", "bolt", true],
  ["Slightly Overshoot Two Image Pop Up", "play"],
  ["5 Floating Image Pop Up", "star"],
  ["Sideways Image Path", "star"],
  ["Roblox 3D Tilted Image Showcase", "bolt", true],
  ["Advanced Image Showcase", "star"],
  ["Simple Image Overshoot Pop Up", "play"],
  ["Breaking Image In Half (Slide Up)", "play"],
  ["GTA Cash Counter Overlay", "star", true],
  ["Wavy Image Pop Up", "star"],
  ["Bold Minecraft Calendar", "star"],
  ["Simple Rotated Shaking Pop-Up", "play"],
  ["GTA Weapon Display Overlay", "star", true],
  ["Floating Shiny Image Pop Up", "star"],
  ["Vertical Sliding Through Images", "star"],
  ["Items Slide Up-Down", "play"],
  ["Horizontal Sliding Through Images", "star"],
  ["Downward Image Path", "star"],
  ["Shiny Bouncing Image Pop-Up", "star"],
  ["Custom Backdrop", "play"],
  ["Simple Scaling Pop Up", "play"],
  ["Image Pop Up & Glint Swipe", "play"],
  ["Media Stack Pop Up", "star"],
  ["Minecraft Item Spotlight Showcase", "star"],
  ["Triple Pushing Image Pop Up", "star"],
  ["Image Shattering Into Pieces (Slide Up)", "play"],
  ["Elastic Bouncy Image Pop-Up", "play"],
  ["3D Minecraft 100 Days Title Vanilla Text", "play"],
  ["Glitchy Structure Explainer", "star"],
  ["Gridded Item Stats", "play"],
  // ---- New Drops
  ["Minecraft Japanese Character Showcase Screen", "bolt"],
  ["10 Day Challenge Progress Tracker", "star"],
  ["Kinetic Light Leak Chapter Title", "bolt"],
  ["GTA Evolution Timeline Media Scroll", "star"],
  ["Pixel Reveal Chapter Sidebar Card", "bolt"],
  ["SaaS Product Pixelated Intro Showcase", "bolt"],
  ["Fancy Leader Board Display", "bolt"],
  ["Money Deduction Overlay Counter", "star"],
  ["Historical Explorer Field Kit Display", "star"],
  ["Wavy Glossy 3D Text Title", "star"],
  ["Playful Game Over Title Screen", "star"],
  ["Strikethrough Text Badge Overlay", "star"],
  ["Minecraft Midnight Media Showcase", "star"],
  ["Minecraft Item Pile & Text Pop-Up", "star"],
  ["Minecraft Player Armor Overlay Showcase", "star"],
  ["Minecraft Scattered Photo Card Display", "bolt"],
  ["Vintage Parchment World Map Display", "bolt"],
  // ---- For you
  ["Pokémon Shiny Found 3D Text", "bolt"],
  ["Fullscreen Shaky Tweet Showcase", "bolt"],
  ["3D Mystery Box Pop Up", "star"],
  ["Foggy Glow Retro TV Media Display", "bolt"],
  ["Dreamy Fog Chapter Screen", "bolt"],
  // ---- Trends
  ["Product Feature Stats Screen", "play"],
  ["Easy Glitched Text", "play"],
  ["Diagonal Split Chapter Intro", "play"],
  ["GPT Astra Cinematic Dark Title Screen", "star"],
  ["Branded Chapter Screen", "star"],
  ["Pokémon Text Overlay", "star"],
  ["Wooden Marker Pointer & Icon", "play"],
  ["Simplified Google Search Trends Graph", "star"],
  ["iMac Screen Apple Product Reveal", "bolt"],
  ["Simple Text Background", "play"],
  ["New iPhone Presentation", "star"],
  ["Advanced Twitch VOD Selector", "bolt"],
];

const byTitle = new Map<string, Animation>();
const make = (title: string, kind: AnimKind, isNew = false): Animation => ({
  id: slug(title),
  title,
  kind,
  isNew,
  video: videoByTitle[title]?.thumb,
  preview: videoByTitle[title]?.preview,
});
for (const [title, kind, isNew] of seed) byTitle.set(title, make(title, kind, isNew));
// working videos from the first catalog attempts that are not in the screenshots
for (const title of Object.keys(videoByTitle)) if (!byTitle.has(title)) byTitle.set(title, make(title, "star"));

const pick = (titles: string[]): Animation[] =>
  titles.map((t) => {
    const item = byTitle.get(t);
    if (!item) throw new Error(`Unknown animation: ${t}`);
    return item;
  });

/** "Animations for you" (For you page) */
export const forYou = pick([
  "GTA Weapon Display Overlay",
  "Floating Shiny Image Pop Up",
  "Shiny Bouncing Image Pop-Up",
  "Pokémon Shiny Found 3D Text",
  "GTA Cash Counter Overlay",
  "Fullscreen Shaky Tweet Showcase",
  "Simple Image Overshoot Pop Up",
  "Media Stack Pop Up",
  "Elastic Bouncy Image Pop-Up",
  "3D Mystery Box Pop Up",
  "Foggy Glow Retro TV Media Display",
  "Dreamy Fog Chapter Screen",
]);

/** "Trends for you" (For you page) */
export const trends = pick([
  "Product Feature Stats Screen",
  "Easy Glitched Text",
  "Diagonal Split Chapter Intro",
  "GPT Astra Cinematic Dark Title Screen",
  "Branded Chapter Screen",
  "Pokémon Text Overlay",
  "Wooden Marker Pointer & Icon",
  "Simplified Google Search Trends Graph",
  "iMac Screen Apple Product Reveal",
  "Simple Text Background",
  "New iPhone Presentation",
  "Advanced Twitch VOD Selector",
]);

/** "Fresh drops" (New Drops page) */
export const newDrops = pick([
  "Roblox 3D Tilted Image Showcase",
  "MacBook iMessage Chat Conversation Display",
  "GTA Weapon Display Overlay",
  "GTA Cash Counter Overlay",
  "Minecraft Japanese Character Showcase Screen",
  "10 Day Challenge Progress Tracker",
  "Kinetic Light Leak Chapter Title",
  "GTA Evolution Timeline Media Scroll",
  "Pixel Reveal Chapter Sidebar Card",
  "SaaS Product Pixelated Intro Showcase",
  "Fancy Leader Board Display",
  "Money Deduction Overlay Counter",
  "Historical Explorer Field Kit Display",
  "Wavy Glossy 3D Text Title",
  "Playful Game Over Title Screen",
  "Strikethrough Text Badge Overlay",
  "Minecraft Midnight Media Showcase",
  "Minecraft Item Pile & Text Pop-Up",
  "Minecraft Player Armor Overlay Showcase",
  "Minecraft Scattered Photo Card Display",
  "Vintage Parchment World Map Display",
]);

/** Everything, for the "All animations" page. */
export const allAnimations: Animation[] = [...byTitle.values()];

// ---------------------------------------------------------------------------
// Tabs on the All animations page. The original does not show which animation
// belongs to which tab, so this is a keyword guess (change it freely).
// ---------------------------------------------------------------------------
export type CategoryId = "reminders" | "gaming" | "challenges" | "insights" | "basics";
export const categoryIds: CategoryId[] = ["reminders", "gaming", "challenges", "insights", "basics"];

export function categoryOf(title: string): CategoryId {
  if (/gta|minecraft|roblox|pok[eé]|fortnite|game|twitch|stronghold|crafting|enchanting|boss|weapon|armor|samurai|players map|joining team|discord/i.test(title)) return "gaming";
  if (/challenge|calendar|leader ?board|tracker|progress|counter|counting|timeline|true or false|creator codes|achievement/i.test(title)) return "challenges";
  if (/stats|trends?|graph|google|search|feature|product|imac|iphone|macbook|presentation|apple|saas|compare|comparison|review|rating|likes/i.test(title)) return "insights";
  if (/notification|reminder|alarm|timer|checklist|objective|badge|chat|message|tweet|alert|follow|sub |toggle|check pop/i.test(title)) return "reminders";
  return "basics";
}

const byId = new Map<string, Animation>(allAnimations.map((a) => [a.id, a]));

/** Find one animation by its id (slug). */
export function getAnimation(id: string): Animation | undefined {
  return byId.get(id);
}
