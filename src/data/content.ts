import { cards } from "./site";
import motionTitle from "@/assets/motion-title.jpg";
import results from "@/assets/results.jpg";
import challenge from "@/assets/challenge.jpg";
import catSaas from "@/assets/categories/saas.webp";
import catGaming from "@/assets/categories/gaming.webp";
import catDocumentary from "@/assets/categories/documentary.webp";
import catReminders from "@/assets/categories/social-reminders.webp";
import catMotionTitles from "@/assets/categories/motion-titles.webp";
import catChallenges from "@/assets/categories/challenges.webp";
import stepPick from "@/assets/steps/step-1-pick-animation.webp";
import stepMake from "@/assets/steps/step-2-make-it-yours.webp";
import stepExport from "@/assets/steps/step-3-export-drop-in.webp";
import benefitEasy from "@/assets/benefits/benefit-easy-to-use.webp";
import benefitFast from "@/assets/benefits/benefit-faster-workflow.webp";
import benefitCraft from "@/assets/benefits/benefit-craft-styles.webp";

export const imagery = { motionTitle, results, challenge };
export const categories = [
  { title: "SaaS", slug: "saas-intro", text: "Explain your product clearly and make every feature look polished", img: catChallenges, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/finance%20preview.mp4" },
  { title: "Gaming", slug: "gaming", text: "Animations that match the pace and energy of gaming content", img: catGaming, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/gaming%20previews.mp4" },
  { title: "Documentary", slug: "documentary", text: "Everything you need to tell stories that keep viewers hooked", img: catDocumentary, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/Reviews%20Previews.mp4" },
  { title: "Social reminders", slug: "reminders", text: "Creative ways to turn viewers into subscribers and followers", img: catReminders, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/reminder%20preview.mp4" },
  { title: "Challenges", slug: "challenges", text: "Animations that bring the energy and stakes of challenge content to life", img: catSaas, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/challenge%20preview.mp4" },
  { title: "Motion titles", slug: "tech", text: "Endless ways to make your words move and match your style", img: catMotionTitles, video: "https://storage.googleapis.com/ccleaf_assets_bucket/assets/MotionTitles%20Previews.mp4" },
];
export const steps = [
  { title: "Pick an animation", time: "~10s", text: "Choose from 500+ proven animations", img: stepPick },
  { title: "Make it yours", time: "~20s", text: "Customize colors, text, images, and values.", img: stepMake },
  { title: "Export & drop in", time: "~30s", text: "Download in 4K and drag the file into your editor.", img: stepExport },
];
export const benefits = [
  { eyebrow: "No design skills needed", title: "Easy-to-use. Zero learning curve", text: "Open it and start customizing — no design background, no steep curve, no figuring it out. It's made by creators, for creators like you, so every tool is exactly where you'd expect it to be. If you can point and click, you can use ccLeaf.", img: benefitEasy, tone: "lime" },
  { eyebrow: "100% faster workflow", title: "The fastest you'll ever get", text: "ccLeaf is the fastest way to get top-quality animations. What used to take hours or even days - now takes seconds. Animations can export in 4K at 60fps with a transparent background, ready to drop straight into Premiere Pro, DaVinci Resolve, CapCut, or Final Cut. No slowdown.", img: benefitFast, tone: "cyan" },
  { eyebrow: "Community & collections", title: "Craft & explore styles", text: "Save animations you love, create custom variants, and organize everything into collections. Explore what others are making, remix new ideas, and share your own collections with the community.", img: benefitCraft, tone: "pink" },
];
export const testimonials = [
  { title: "Saved me hours every single week", text: "Having ready-to-customize motion graphics makes my weekly editing routine so much easier.", name: "PixelNova", subs: "1.2m subscribers" },
  { title: "So much faster to customize", text: "I can match the colors and titles to my channel without starting from a blank project.", name: "StoryLane", subs: "540k subscribers" },
  { title: "A library full of inspiration", text: "There's always a new idea for my next video. The gaming templates are my favorite.", name: "GamerRaj", subs: "860k subscribers" },
  { title: "Made for creators", text: "Simple controls, beautiful animations, and a much more consistent look across my uploads.", name: "CraftyKai", subs: "720k subscribers" },
  { title: "My videos feel more polished", text: "The little details make such a difference. I can focus on telling a better story.", name: "DailyDoc", subs: "410k subscribers" },
  { title: "Less time on small changes", text: "Updating titles and colors is quick. I don't have to rebuild each graphic from scratch.", name: "NeoPlays", subs: "1.9m subscribers" },
];
export const faqCategories = ["All", "Affiliates", "Compatibility", "Delivery", "Editor", "Most Asked", "Payments", "Support", "Website"];
export const faqs = [
  { category: "Most Asked", q: "Why choose ccLeaf over hiring animators or using AI animation tools?", a: "Designer-made templates give you consistent results without starting from scratch. Choose a style, customize the details, and keep the look of your videos consistent." },
  { category: "Most Asked", q: "Do I need any animation or editing skills to use ccLeaf?", a: "No animation experience is needed to explore the templates and customize the demo. A basic understanding of your video editor helps when adding graphics to a video." },
  { category: "Most Asked", q: "I need animations but don’t see them in ccLeaf. What should I do?", a: "Browse the different categories or send a request through the contact page. New categories can be added to the library." },
  { category: "Support", q: "I need help. How can I get support?", a: "Visit Contact for help topics and the support form." },
  { category: "Website", q: "What is ccLeaf?", a: "ccLeaf is this internship project's motion-graphics website concept, with a browsable catalog and interactive customization preview." },
  { category: "Compatibility", q: "What software are these motion graphics compatible with?", a: "Motion graphics can be used in video editors including Premiere Pro, After Effects, DaVinci Resolve, CapCut, Canva, Filmora, Vegas Pro, iMovie, and OBS Studio. Actual compatibility depends on the exported file format." },
  { category: "Payments", q: "How do I subscribe to your service?", a: "Explore the plans on the Pricing page. Purchases are not enabled in this internship demonstration." },
  { category: "Website", q: "What types of motion graphics are available?", a: "Browse SaaS, gaming, documentary, social reminders, challenges, and motion titles." },
  { category: "Editor", q: "Can I edit the motion graphics directly on your platform?", a: "The interactive preview lets you change a title and color. This project does not include the original site's video rendering service." },
  { category: "Compatibility", q: "Are there any system requirements?", a: "Use a modern desktop or mobile browser. No desktop animation software is required to browse the website." },
  { category: "Payments", q: "Why are there export limits?", a: "Production rendering services use limits to manage computing costs. The plan comparison here is sample content for this design reproduction." },
  { category: "Editor", q: "Why do cooldown periods exist?", a: "Rendering cooldowns help production services manage requests fairly. This project's preview does not use a rendering queue." },
  { category: "Editor", q: "Why can’t I render animations as a free user?", a: "Video rendering and account entitlements are not connected in this demonstration." },
  { category: "Payments", q: "Can I get a refund?", a: "This website does not take payments. For the original service's purchases, contact that service directly and review its policy." },
  { category: "Support", q: "Where can I contact support?", a: "Open the Contact page to see the support topics and send a local demonstration request." },
  { category: "Compatibility", q: "How do I open a transparent MOV animation file?", a: "Import it directly into an editor that supports alpha-channel MOV files. Some media players do not display transparency correctly." },
  { category: "Affiliates", q: "How do I become an affiliate?", a: "The Affiliate page shows the program layout. Applications and payouts are not connected in this demonstration." },
  { category: "Affiliates", q: "Do affiliates get free plans or products?", a: "Program terms vary. The program displayed here is illustrative, not an active affiliate offer." },
  { category: "Affiliates", q: "How long does affiliate approval take?", a: "There is no live approval process in this project. The form demonstrates the application interface only." },
  { category: "Affiliates", q: "Will I get a discount code as an affiliate?", a: "Codes and referral tracking would need a connected account and payment service." },
  { category: "Payments", q: "Why is the Ultimate plan more expensive?", a: "The sample comparison includes higher resolution, more exports, and more storage on the Ultimate tier." },
  { category: "Website", q: "How do I delete my account?", a: "No account is created by this demonstration, so no account data is retained." },
  { category: "Payments", q: "Does ccLeaf offer a free trial?", a: "You can explore the website and customization preview freely. The trial buttons demonstrate the registration screen; they do not start a paid subscription." },
  { category: "Editor", q: "Can I change the font or colors?", a: "You can change the title and accent color in the local preview. The website fonts and full content are also editable in the project source." },
  { category: "Editor", q: "Does ccLeaf support all languages and custom fonts?", a: "The preview accepts Unicode text. Display depends on the selected font's available characters." },
  { category: "Editor", q: "Can I make animations longer or shorter?", a: "The demo includes a play/pause preview. Full timeline editing is not included." },
  { category: "Website", q: "How does ccLeaf work?", a: "Browse a template, open its preview, and customize your text and color. The source guide explains how to extend the project." },
  { category: "Payments", q: "When do monthly exports reset?", a: "The comparison shows example monthly allowances only; no billing or export balances are tracked." },
  { category: "Payments", q: "Can I cancel my subscription anytime?", a: "There are no active subscriptions on this website." },
  { category: "Delivery", q: "When will I receive my animations?", a: "The library previews are available immediately. Video export delivery requires a rendering service, which is outside this website reproduction." },
  { category: "Delivery", q: "When are new animations released?", a: "New entries can be added to the catalog data whenever you update this project." },
  { category: "Editor", q: "Why is the editor preview low quality?", a: "Production editors often lower preview quality for speed. The images here are locally stored replacement assets." },
  { category: "Affiliates", q: "When are affiliate payouts?", a: "No commissions or payouts are processed by this demo." },
];
export const plans = [
  { name: "Essential", tone: "lime", monthly: 19, yearly: 16.88, description: "For new creators. Just starting out.", animations: "200+", exports: 40, resolution: "1080p", previews: "500", variants: "25", collections: "3", cooldown: "15s", upload: "15 MB" },
  { name: "Plus", tone: "cyan", monthly: 64, yearly: 51.88, description: "For most creators. Ready to level up.", animations: "500+", exports: 100, resolution: "2K", previews: "Unlimited", variants: "600", collections: "15", cooldown: "10s", upload: "25 MB" },
  { name: "Ultimate", tone: "pink", monthly: 109, yearly: 84.88, description: "For established creators. Creating at scale.", animations: "700+", exports: 200, resolution: "4K", previews: "Unlimited", variants: "Unlimited", collections: "Unlimited", cooldown: "5s", upload: "100 MB" },
];
export const animations = ([
  ["Legendary Weapon Info & Abilities", "Gaming", cards[1]], ["GTA Weapon Display Overlay", "Gaming", challenge], ["GTA Cash Counter Overlay", "Insights", results],
  ["Minecraft Character Showcase", "Gaming", cards[1]], ["10 Day Challenge Progress Tracker", "Challenges", challenge], ["Kinetic Chapter Title", "Basics", motionTitle],
  ["Evolution Timeline Media Scroll", "Insights", cards[2]], ["Pixel Reveal Chapter Card", "Basics", cards[3]], ["SaaS Product Intro Showcase", "Basics", cards[3]],
  ["Fancy Leader Board Display", "Challenges", results], ["Money Deduction Overlay", "Insights", results], ["Wavy Glossy 3D Text Title", "Basics", motionTitle],
  ["Playful Game Over Title", "Gaming", challenge], ["Subscribe Reminder", "Reminders", cards[0]], ["Midnight Media Showcase", "Reminders", cards[2]],
] as const).map(([title, category, img], id) => ({ id, title, category, img }));