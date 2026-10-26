import { brand } from "@/data/site";

export function pageHead(title: string, description: string) {
  return { meta: [
    { title: `${brand.name} - ${title}` },
    { name: "description", content: description },
    { property: "og:title", content: `${brand.name} - ${title}` },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ] };
}