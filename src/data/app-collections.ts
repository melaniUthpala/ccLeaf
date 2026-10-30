import samurai from "@/assets/app/col-samurai.jpg";
import tech from "@/assets/app/col-tech.jpg";
import apple from "@/assets/app/col-apple.jpg";

export type AppCollection = { id: string; name: string; count: number; image: string };

export const appCollections: AppCollection[] = [
  { id: "tech-creator-set", name: "Tech Creator Set", count: 34, image: tech },
  { id: "tech-apple-26", name: "Tech - Apple '26", count: 27, image: apple },
  { id: "minecraft-samurai-i", name: "Minecraft Samurai I", count: 21, image: samurai },
];
