import type { SetName, TextBlock } from "@/lib/content";
import { CardRail, Column, splitBody } from "./body";
import { Bloom } from "./icons";
import { Photo } from "./photo";
import { Heading } from "./sections";

type Props = { block: TextBlock; tone: "white" | "sand" | "moss"; flip: boolean; current: string; shown: Set<SetName> };

const bg = { white: "bg-white", sand: "bg-sand", moss: "on-moss relative isolate overflow-hidden bg-moss text-white" };
const two = "gutter grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-[clamp(48px,6vw,96px)]";

/* A heading with its copy. Layout follows the content: beside a photo, or heading left and copy right. */
export function TextSection({ block, tone, flip, current, shown }: Props) {
  const light = tone === "moss";
  const photo = block.images[0];
  // each card row appears once per page
  const parts = splitBody(block.body).filter((p) => !p.wide || (!shown.has(p.set) && shown.add(p.set)));
  const first = parts[0] && !parts[0].wide ? parts.shift() : undefined;
  const nodes = first && !first.wide ? first.nodes : [];

  return (
    <section className={`flex flex-col gap-8 py-14 lg:gap-12 lg:py-[104px] ${bg[tone]}`}>
      {light && <Bloom className="-right-24 -bottom-24 w-[300px] lg:right-auto lg:-bottom-[190px] lg:left-[calc(var(--g)-190px)] lg:w-[600px]" />}
      {photo ? (
        <div className="gutter grid gap-6 lg:grid-cols-2 lg:gap-[clamp(48px,6vw,88px)]">
          <div className={`self-start lg:sticky lg:top-[116px] ${flip ? "lg:order-2" : ""}`}>
            <div data-pic className="h-[240px] overflow-hidden rounded-[18px] sm:h-[340px] lg:h-[460px] lg:rounded-[22px]">
              <Photo src={photo.src} alt={photo.alt} parallax sizes="(min-width: 900px) 560px, 100vw" className="h-[112%] w-full" />
            </div>
          </div>
          <div className="flex flex-col gap-5 lg:gap-7 lg:self-center">
            <Heading eyebrow={block.eyebrow} title={block.title} light={light} />
            <Column nodes={nodes} light={light} />
          </div>
        </div>
      ) : (
        <div className={two}>
          <Heading eyebrow={block.eyebrow} title={block.title} light={light} className="lg:sticky lg:top-[116px] lg:self-start" />
          <Column nodes={nodes} light={light} />
        </div>
      )}
      {parts.map((p, i) =>
        p.wide ? (
          <CardRail key={i} set={p.set} current={current} light={light} />
        ) : (
          <div key={i} className={two}><div className="max-lg:hidden" /><Column nodes={p.nodes} light={light} /></div>
        ),
      )}
    </section>
  );
}
