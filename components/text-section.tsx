import type { Node, SetName, TextBlock } from "@/lib/content";
import { CardRail, Column, splitBody } from "./body";
import { PHONE, TEL } from "@/lib/site";
import { Bloom, Phone } from "./icons";
import { Photo } from "./photo";
import { Heading } from "./sections";

type Props = { block: TextBlock; tone: "white" | "sand" | "moss"; flip: boolean; current: string; shown: Set<SetName> };

const bg = { white: "bg-white", sand: "bg-sand", moss: "on-moss relative isolate overflow-clip bg-moss text-white" };
const two = "gutter grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.5fr)] lg:gap-[clamp(48px,6vw,96px)]";

/* Closing copy in a panel of its own, with a photo and ways to get in touch */
function ContactPanel({ nodes, sand }: { nodes: Node[]; sand: boolean }) {
  return (
    <div className="gutter lg:pt-6">
      <div data-rv className={`grid overflow-hidden rounded-[18px] lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)] lg:rounded-[22px] ${sand ? "bg-sand" : "border border-line bg-white"}`}>
        <div className="flex flex-col gap-5 px-5 py-8 sm:p-8 lg:gap-7 lg:p-[clamp(40px,4.4vw,64px)]">
          <h2 className="h2 h2-long">Don’t wait to get help</h2>
          <Column nodes={nodes} />
          <div className="flex flex-col gap-2.5 sm:flex-row lg:flex-col lg:gap-3 xl:flex-row">
            <a href={TEL} className="btn-clay h-14"><Phone />Call {PHONE}</a>
            <a href="#callback" className="btn-line h-14">Request a callback</a>
          </div>
        </div>
        <div className="h-[240px] max-lg:order-first sm:h-[340px] lg:relative lg:h-auto">
          <Photo src="/images/women-talking.webp" alt="Woman smiling during a conversation with a counselor" sizes="(min-width: 900px) 580px, 100vw" className="h-full w-full lg:absolute lg:inset-0" />
        </div>
      </div>
    </div>
  );
}

/* A heading with its copy. Layout follows the content: beside a photo, or heading left and copy right. */
export function TextSection({ block, tone, flip, current, shown }: Props) {
  const light = tone === "moss";
  const photo = block.images[0];
  // each card row appears once per page
  const parts = splitBody(block.body).filter((p) => !p.wide || (!shown.has(p.set) && shown.add(p.set)));
  const first = parts[0] && !parts[0].wide ? parts.shift() : undefined;
  const nodes = first && !first.wide ? first.nodes : [];

  // nothing beside the title: it takes the full width, and shares its line with the arrows of a card row
  const alone = !photo && nodes.length === 0 && <Heading eyebrow={block.eyebrow} title={block.title} light={light} className={`max-lg:[&_h2]:text-[30px] ${parts[0]?.wide ? "" : "gutter"}`} />;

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
      ) : alone ? (
        !parts[0]?.wide && alone
      ) : (
        <div className={two}>
          <Heading eyebrow={block.eyebrow} title={block.title} light={light} className="lg:sticky lg:top-[116px] lg:self-start" />
          <Column nodes={nodes} light={light} />
        </div>
      )}
      {parts.map((p, i) =>
        p.wide ? (
          <CardRail key={i} set={p.set} current={current} head={(i === 0 && alone) || undefined} light={light} />
        ) : (
          <div key={i} className={two}><div className="max-lg:hidden" /><Column nodes={p.nodes} light={light} /></div>
        ),
      )}
      {block.contact && <ContactPanel nodes={block.contact} sand={tone === "white"} />}
    </section>
  );
}
