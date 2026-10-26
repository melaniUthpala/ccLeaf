// "Works with your setup" icons.
// Images are loaded automatically from src/assets/tools/*.webp
// The icon name = the file name (without .webp).
const files = import.meta.glob("../assets/tools/*.webp", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Left-to-right order (same as the reference site).
// Any other file in the folder is added at the end.
const order = [
  "InShot",
  "KineMaster",
  "AdobePremierePro",
  "AdobeAfterEffects",
  "AdobeRush",
  "AdobeExpress",
  "DaVinciResolve",
  "HitFilmExpress",
  "CapCut",
  "Canva",
  "AlightMotion",
  "WondershareFilmora",
  "SonyVegas",
  "VegasPro21",
  "iMovie",
  "Streamlabs",
  "OBSStudio",
  "XSplit",
  "VN",
];

const all = Object.entries(files).map(([path, src]) => ({
  name: (path.split("/").pop() ?? "").replace(/\.webp$/i, ""),
  src,
}));

const ordered = order
  .map((name) => all.find((t) => t.name === name))
  .filter((t): t is { name: string; src: string } => Boolean(t));
const rest = all.filter((t) => !order.includes(t.name));

export const toolIcons = [...ordered, ...rest];