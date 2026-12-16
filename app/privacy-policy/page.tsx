import { Column } from "@/components/body";
import { PageHero } from "@/components/page-hero";
import { getPage, lead } from "@/lib/content";
import { meta } from "@/lib/metadata";

const page = getPage("/privacy-policy");
export const metadata = meta(page.path, page.title, page.description);

export default function Privacy() {
  return (
    <>
      <PageHero title={page.h1} lead={lead(page.path)} cta={false} />
      <section className="gutter bg-white py-14 lg:py-[104px]">
        <div className="mx-auto flex max-w-[720px] flex-col gap-7">
          {page.blocks.map((b, i) => b.type === "text" && (
            <div key={i} className="flex flex-col gap-5">{b.title && <h2 className="h2">{b.title}</h2>}<Column nodes={b.body} /></div>
          ))}
        </div>
      </section>
    </>
  );
}
