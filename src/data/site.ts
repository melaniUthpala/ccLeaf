// ============================================================
// ALL WEBSITE TEXT & IMAGES LIVE HERE.
// Change the words / pictures in this file to rebrand the site.
// ============================================================
import card1 from "@/assets/card-1.jpg";
import card2 from "@/assets/card-2.jpg";
import card3 from "@/assets/card-3.jpg";
import card4 from "@/assets/card-4.jpg";

export const brand = {
  name: "ccLeaf",
  banner: "FREE ccLeaf TRIAL",
  bannerBadge: "LIMITED TIME",
};

export const nav = ["Animations", "FAQ", "Pricing"];

export const hero = {
  eyebrow: "Trusted by 50K+ creators",
  titleStart: "Studio-grade motion graphics in",
  titleHighlight: "seconds",
  description:
    "Your videos deserve better motion graphics. The best animations, customized at lightning speed. No complex software, no learning curve. Just export and drop in your workflow.",
  cta: "Start for free",
  secondary: "Watch demo (45s)",
};

export const cards = [card1, card2, card3, card4] as const;

export const stats = [
  { value: "2X", label: "faster workflow" },
  { value: "1.5B", label: "total views generated" },
  { value: "50K", label: "creators & teams" },
];

export const creators = [
  { name: "PixelNova", subs: "1.2m subscribers" },
  { name: "GamerRaj", subs: "860k subscribers" },
  { name: "TechWithAmi", subs: "2.1m subscribers" },
  { name: "StoryLane", subs: "540k subscribers" },
  { name: "BlockMaster", subs: "3.4m subscribers" },
  { name: "DailyDoc", subs: "410k subscribers" },
  { name: "NeoPlays", subs: "1.9m subscribers" },
  { name: "CraftyKai", subs: "720k subscribers" },
];

export const catalog = {
  eyebrow: "Ever-growing catalog",
  title: "Motion graphics made by real designers",
  description:
    "Explore polished motion graphics for gaming, social reminders, documentaries, and more. All ready to customize inside ccLeaf.",
  cta: "Explore all animations",
  categories: [
    { title: "SaaS", text: "Show off your product and make every feature shine", img: card4 },
    { title: "Gaming", text: "Animations that keep up with high-energy gameplay", img: card2 },
    { title: "Social reminders", text: "Turn viewers into subscribers and followers", img: card1 },
    { title: "Chat stories", text: "Tell conversations in a fun, animated way", img: card3 },
  ],
};

export const editor = {
  eyebrow: "Complete creative freedom",
  title: "Turn any animation into your own",
  description:
    "Customize the text, colors, images, fonts, and values of any animation in just a few clicks — no design skills needed.",
};

export const tools = [
  "Premiere Pro", "After Effects", "DaVinci Resolve", "CapCut",
  "Canva", "Filmora", "Vegas Pro", "iMovie", "OBS Studio",
];

export const finalCta = {
  title: "Ready to level up your videos?",
  text: "Join thousands of creators using ccLeaf today.",
  cta: "Start for free",
};
