import { RowLinks } from "@/components/body";
import { PageHero } from "@/components/page-hero";

const links = [["/", "Home"], ["/treatment", "Levels of care"], ["/conditions", "What we treat"], ["/insurance", "Insurance"], ["/location", "Locations"], ["/contact", "Contact"]];

export default function NotFound() {
  return (
    <>
      <PageHero title="We can’t find that page" overlap={false} cta={false} meta="It may have moved. These are good places to continue, or call us at any hour." />
      <section className="gutter bg-white py-14 lg:py-[104px]"><RowLinks items={links.map(([href, title]) => ({ href, title }))} /></section>
    </>
  );
}
