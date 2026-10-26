// Creators marquee data.
// Avatars are loaded automatically from src/assets/creators/*.jpg
// The creator name = the file name (without .jpg).
const files = import.meta.glob("../assets/creators/*.jpg", {
  eager: true,
  import: "default",
}) as Record<string, string>;

// Subscriber line shown under each name: "FileName": "1.2m subscribers"
// Creators not listed here show no subscriber line.
const subs: Record<string, string> = {
  // Numbers seen on the reference site
  "ProjectSupreme": "3.07m subscribers",
  "MagaGames": "1.56m subscribers",
  "Moose": "5.47m subscribers",
  "Darix": "541k subscribers",
  "Myles": "898k subscribers",
  "Moose TV": "1.75m subscribers",
  // SAMPLE numbers (made up for the practice site) - replace with real ones before real use
  "Adriense": "412k subscribers",
  "Awesomeellina": "1.12m subscribers",
  "Axoh": "276k subscribers",
  "bamf": "689k subscribers",
  "BeckBroJack": "1.84m subscribers",
  "Branzy": "953k subscribers",
  "Briannaplays": "2.31m subscribers",
  "BullkyStar": "748k subscribers",
  "CrisGreen": "1.47m subscribers",
  "Dr Duke": "362k subscribers",
  "Farzy": "1.05m subscribers",
  "flayming": "2.68m subscribers",
  "Fru": "594k subscribers",
  "Grazer": "835k subscribers",
  "halweton": "1.29m subscribers",
  "Ho`nam": "467k subscribers",
  "Joshemve": "721k subscribers",
  "Knarfy": "1.93m subscribers",
  "LockDownLife": "318k subscribers",
  "Mantix": "884k subscribers",
  "MindOfNeo": "2.04m subscribers",
  "NotVixios": "1.36m subscribers",
  "parradix": "506k subscribers",
  "PaulGG": "1.71m subscribers",
  "PreastonPlays": "3.22m subscribers",
  "RageTrain": "637k subscribers",
  "RianNotBryan": "1.18m subscribers",
  "Sharpness": "445k subscribers",
  "Silentiosu": "928k subscribers",
  "Sirud": "259k subscribers",
  "Skeppy": "4.15m subscribers",
  "Suhaib": "783k subscribers",
  "Sword4000": "1.58m subscribers",
  "TheBestCubeHD": "2.47m subscribers",
  "Tubbo": "3.64m subscribers",
  "UnspeakablePlays": "2.86m subscribers",
  "Wilo": "399k subscribers",
  "yeslucis": "654k subscribers",
  "Zetro": "1.02m subscribers",
  "Zova": "873k subscribers",
};

export const creators = Object.entries(files).map(([path, avatar]) => {
  const name = (path.split("/").pop() ?? "").replace(/\.jpg$/i, "");
  return { name, avatar, subs: subs[name] ?? "" };
});