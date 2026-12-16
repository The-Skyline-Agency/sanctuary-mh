import { Gallery } from "@/components/gallery";
import { Intro, PageHero } from "@/components/page-hero";
import { HelpBand, Insurance, WhyAndCallback } from "@/components/sections";
import { getPage, lead, type GalleryBlock, type TextBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/our-facility");
export const metadata = meta(page.path, page.title, page.description);

export default function Facility() {
  const galleries = page.blocks.filter((b): b is GalleryBlock => b.type === "gallery");
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Intro {...(page.blocks[0] as TextBlock)} images={[{ src: "/images/exterior.webp", alt: "Southwest Ranches facility at sunset" }]} />
      {galleries.map((g, i) => <Gallery key={g.title} block={g} tone={i % 2 ? "sand" : "white"} />)}
      <Insurance />
      <WhyAndCallback />
    </>
  );
}
