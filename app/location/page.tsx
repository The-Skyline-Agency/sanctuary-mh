import { Gallery } from "@/components/gallery";
import { Locations } from "@/components/locations";
import { PageHero } from "@/components/page-hero";
import { HelpBand, Insurance, WhyAndCallback } from "@/components/sections";
import { getPage, lead, type GalleryBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/location");
export const metadata = meta(page.path, page.title, page.description);

export default function Location() {
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} />
      <Locations />
      <WhyAndCallback />
      <Gallery block={page.blocks.find((b): b is GalleryBlock => b.type === "gallery")!} />
      <Insurance />
      <HelpBand />
    </>
  );
}
