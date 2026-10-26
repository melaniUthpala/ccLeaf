// Discover page catalog (15 cards, same order as the reference site).
// icon: "star" = blue sparkle, "bolt" = pink lightning
// video: preview URL. Leave "" if you don't have one yet -> a placeholder is shown.
// Tip: to host videos yourself, put the .mp4 files in /public/videos/ and use "/videos/name.mp4".
export type CatalogItem = {
  id: number;
  title: string;
  category: "Reminders" | "Gaming" | "Challenges" | "Insights" | "Basics";
  icon: "star" | "bolt";
  isNew: boolean;
  video: string;
};

export const catalog: CatalogItem[] = [
  { id: 1, title: "GTA Weapon Display Overlay", category: "Gaming", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/ae14bfa2-554c-45a9-bd59-a8e7a1920dae.mp4" },
  { id: 2, title: "GTA Cash Counter Overlay", category: "Insights", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/a3df0541-3960-447f-a204-92eee946ea4f.mp4" },
  { id: 3, title: "Minecraft Japanese Character Showcase Screen", category: "Gaming", icon: "bolt", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/65b582f8-916b-409a-aaaa-e699f57ddd86.mp4" },
  { id: 4, title: "10 Day Challenge Progress Tracker", category: "Challenges", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/d6fbf7ca-55b6-403a-b39a-250d95dd7216.mp4" },
  { id: 5, title: "Kinetic Light Leak Chapter Title", category: "Basics", icon: "bolt", isNew: true, video: "https://cdn.ccleaf.com/thumbnails/1790949091751-2dee070a97513269a7aa3806.mp4" },
  { id: 6, title: "GTA Evolution Timeline Media Scroll", category: "Insights", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/fa6fd3fa-411c-41eb-b0bf-83a39c24308f.mp4" },
  { id: 7, title: "Pixel Reveal Chapter Sidebar Card", category: "Basics", icon: "bolt", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/373462d0-306e-4ebd-a55a-84b6547c3680.mp4" },
  { id: 8, title: "SaaS Product Pixelated Intro Showcase", category: "Basics", icon: "bolt", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/96b4eb77-7cf2-464f-9917-549745f2db90.mp4" },
  { id: 9, title: "Fancy Leader Board Display", category: "Challenges", icon: "bolt", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/4dfba05a-a8a7-4475-b2ad-0f578be57ca7.mp4" },
  { id: 10, title: "Money Deduction Overlay Counter", category: "Insights", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/9ff7ce26-4785-4f61-95f6-6f9c7a210d3c.mp4" },
  { id: 11, title: "Wavy Glossy 3D Text Title", category: "Basics", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/6ccb34de-a039-400d-b3d6-c9bebd661644.mp4" },
  { id: 12, title: "Playful Game Over Title Screen", category: "Gaming", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/235817c8-57be-4039-9a20-4d3d066796ca.mp4" },
  { id: 13, title: "Strikethrough Text Badge Overlay", category: "Basics", icon: "star", isNew: true, video: "https://assets.ccleaf.com/variantAssets/thumb/3d15b76a-43ff-40dd-888e-a538b9bca2ff.mp4" },
  { id: 14, title: "Minecraft Midnight Media Showcase", category: "Reminders", icon: "star", isNew: false, video: "https://assets.ccleaf.com/variantAssets/thumb/5b5e661c-7e1b-4bb4-9b45-04f5f820064c.mp4" },
  { id: 15, title: "Minecraft Item Pile & Text Pop-Up", category: "Gaming", icon: "star", isNew: false, video: "https://assets.ccleaf.com/variantAssets/thumb/72e1434e-4616-4084-8520-3346581ebfcc.mp4" },
];