import { Gallery } from "@/components/gallery";
import { Locations } from "@/components/locations";
import { PageHero } from "@/components/page-hero";
import { HelpBand, Insurance, WhyAndCallback } from "@/components/sections";
import { getPage, type GalleryBlock } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/location");
export const metadata = meta(page.path, page.title, page.description);

export default function Location() {
  return (
    <>
      <PageHero title={page.h1} overlap={false} />
      <Locations />
      <WhyAndCallback />
      <Gallery block={page.blocks.find((b): b is GalleryBlock => b.type === "gallery")!} />
      <Insurance />
      <HelpBand />
    </>
  );
}
