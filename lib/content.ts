import cardsJson from "@/content/cards.json";
import leadsJson from "@/content/leads.json";
import pagesJson from "@/content/pages.json";
import postsJson from "@/content/posts.json";
import sizesJson from "@/content/image-sizes.json";

export type Node =
  | { t: "p" | "h3"; html: string }
  | { t: "ul" | "ol"; items: string[] }
  | { t: "figures"; title?: string; items: { pre?: string; n?: number; text: string }[] }
  | { t: "accordion"; items: { q: string; body: Node[] }[] }
  | { t: "cards" | "links"; set: SetName }
  | { t: "tags"; items: { href: string; title: string }[] }
  | { t: "map"; src: string }
  | { t: "video"; id: string }
  | { t: "img"; src: string; alt: string };

export type Photo = { src: string; alt: string };
/* contact: closing copy shown in its own panel with a photo and buttons */
export type TextBlock = { type: "text"; eyebrow: string; title: string; green: boolean; body: Node[]; images: Photo[]; contact?: Node[] };
export type GalleryBlock = { type: "gallery"; eyebrow: string; title: string; body: Node[]; images: Photo[] };
export type Block = TextBlock | GalleryBlock | { type: "why" | "insurance" | "help" | "contact" | "stats" | "callback" | "verify" | "map" };

export type Page = { path: string; title: string; description: string; h1: string; kicker: string; blocks: Block[] };
export type Post = { slug: string; title: string; date: string; image: string; description: string; body: Node[] };
export type SetName = "conditions" | "treatment" | "therapies";
export type Card = { href: string; img: string; title: string; desc: string };

export const pages = pagesJson as unknown as Page[];
export const posts = postsJson as unknown as Post[];
export const cards = cardsJson as Record<SetName, Card[]>;
/* One line under the title of each page */
export const lead = (path: string) => (leadsJson as Record<string, string>)[path];
export const imageSize = (src: string) => (sizesJson as Record<string, number[]>)[src] ?? [1600, 1067];

export function getPage(path: string) {
  const page = pages.find((p) => p.path === path);
  if (!page) throw new Error(`No content for ${path}`);
  return page;
}

/* Pages under a hub that have no card of their own, such as the wellness guides and the city pages */
export function childPages(hub: string) {
  const carded = new Set(Object.values(cards).flat().map((c) => c.href));
  return pages
    .filter((p) => p.path.startsWith(`${hub}/`) && !carded.has(p.path))
    .map((p) => ({ href: p.path, title: p.h1 }));
}

export const formatDate = (iso: string) =>
  new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
