// Testimonials data.
// Avatars are loaded automatically by creator name (case-insensitive):
//   1) src/assets/testimonials/<Name>.png | .jpg | .jpeg | .webp
//   2) fallback: src/assets/creators/<Name>.jpg
const own = import.meta.glob("../assets/testimonials/*.{png,jpg,jpeg,webp}", {
  eager: true,
  import: "default",
}) as Record<string, string>;
const fromCreators = import.meta.glob("../assets/creators/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

const avatars: Record<string, string> = {};
for (const group of [fromCreators, own]) {
  for (const [path, url] of Object.entries(group)) {
    const name = (path.split("/").pop() ?? "").replace(/\.[^.]+$/, "").toLowerCase();
    avatars[name] = url; // own folder is applied last, so it wins
  }
}

const list = [
  { name: "Farzy", subs: "2.54M subscribers", title: "Saved me hours every single week", text: "Unbelievably helpful as a content creator. Can't recommend it enough — I've saved hours of editing time by using it each week." },
  { name: "LockDownLife", subs: "2.37M subscribers", title: "Shaved so much time off my workflow", text: "It's already shaved so much time off my production process. Also I love how customizable all the animations are." },
  { name: "NotVixios", subs: "2.24M subscribers", title: "Huge catalog, unreal value", text: "Banger site, really high quality animations and so much catalog for the price." },
  { name: "Fru", subs: "1.74M subscribers", title: "The best website made for creators", text: "Literally the best website created for creators. Tons of animations that are SUPER easy to use." },
  { name: "Myles", subs: "845K subscribers", title: "Shots I could never make myself", text: "After all the VFX I've hired and tried, ccLeaf is the best method for YouTube VFX. Shots I could never make, done under a minute." },
  { name: "Reece", subs: "1.89M subscribers", title: "No more laggy After Effects", text: "Made my editing time decrease significantly. No more wasting time in laggy After Effects for small changes. 10/10" },
];

export const testimonials = list.map((t) => ({ ...t, avatar: avatars[t.name.toLowerCase()] ?? "" }));