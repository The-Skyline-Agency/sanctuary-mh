import Link from "next/link";
import type { ReactNode } from "react";
import { cards, type Node, type SetName } from "@/lib/content";
import { Chevron } from "./icons";
import { Photo } from "./photo";
import { Rail } from "./rail";
import { PhotoCard } from "./sections";

const railLabel: Record<SetName, string> = { conditions: "Conditions we treat", treatment: "Levels of care", therapies: "Therapies we offer" };

export function RowLinks({ items, light }: { items: { href: string; title: string }[]; light?: boolean }) {
  return (
    <ul className="grid gap-2 sm:grid-cols-2 lg:gap-3">
      {items.map((l) => (
        <li key={l.href} className="flex">
          <Link href={l.href} className={`flex min-h-[52px] w-full items-center justify-between gap-3 rounded-xl px-4 py-3 text-[15px] leading-[1.35] font-medium transition-colors lg:min-h-15 lg:px-5 lg:text-[16px] ${light ? "bg-white/10 text-white hover:bg-white/20" : "border border-line bg-white text-ink hover:border-edge hover:bg-[#fbf9f4]"}`}>
            {l.title}<Chevron className={light ? "" : "text-clay"} />
          </Link>
        </li>
      ))}
    </ul>
  );
}

/* Copy from the content files; markup there is limited to links, bold, italics and line breaks */
function Prose({ nodes }: { nodes: Node[] }) {
  return (
    <div data-rv className="prose max-w-[68ch]">
      {nodes.map((n, i) => {
        if (n.t === "p") return <p key={i} dangerouslySetInnerHTML={{ __html: n.html }} />;
        if (n.t === "h3") return <h3 key={i} dangerouslySetInnerHTML={{ __html: n.html }} />;
        if (n.t === "ul" || n.t === "ol") {
          const items = n.items.map((html, j) => <li key={j} dangerouslySetInnerHTML={{ __html: html }} />);
          return n.t === "ul" ? <ul key={i}>{items}</ul> : <ol key={i}>{items}</ol>;
        }
        return null;
      })}
    </div>
  );
}

function Accordion({ items, light }: { items: { q: string; body: Node[] }[]; light?: boolean }) {
  const line = light ? "border-white/20" : "border-line";
  return (
    <div data-rv className={`border-t ${line}`}>
      {items.map((it, i) => (
        <details key={i} className={`border-b ${line}`}>
          <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-[17px] leading-[1.35] font-semibold lg:text-[18px]">
            {it.q}<Chevron className={light ? "" : "text-clay"} />
          </summary>
          <div className="pb-6"><Prose nodes={it.body} /></div>
        </details>
      ))}
    </div>
  );
}

/* Percentages as cards: a large figure with its description below. Sets of three sit three across. */
function Figures({ title, items, light }: { title?: string; items: { pre?: string; n?: number; text: string }[]; light?: boolean }) {
  const three = items.length % 3 === 0;
  const odd = items.length % 2 === 1 ? "lg:max-xl:last:col-span-2" : "";
  return (
    <div className="flex flex-col gap-4 lg:gap-5">
      {title && <h3 data-rv className={`font-serif text-[22px] leading-[1.3] font-medium lg:text-[26px] [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 ${light ? "" : "text-ink [&_a]:text-clay"}`} dangerouslySetInnerHTML={{ __html: title }} />}
      <ul className={`grid gap-3 lg:gap-4 ${three ? "sm:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3" : "sm:grid-cols-2"}`}>
        {items.map((it) => (
          <li key={it.text} data-rv className={`flex flex-col gap-2.5 rounded-[18px] border p-5 lg:gap-3 ${three ? `lg:p-6 ${odd}` : "lg:p-7"} ${light ? "border-white/20 bg-white/10" : "border-line bg-[#fbf9f4]"}`}>
            <span className={`flex items-baseline gap-2 font-serif text-[48px] leading-none font-medium ${three ? "sm:text-[42px] lg:text-[46px]" : "lg:text-[60px]"} ${light ? "text-peach" : "text-clay"}`}>
              {it.pre && <span className="text-[20px] lg:text-[24px]">{it.pre}</span>}
              {it.n === undefined ? "Also" : <span><span data-count={it.n}>{it.n}</span>%</span>}
            </span>
            <span className={`leading-[1.5] [&_a]:underline [&_a]:decoration-1 [&_a]:underline-offset-4 ${three ? "" : "lg:text-[17px]"} ${light ? "text-[#e4e7dc] [&_a]:text-white" : "text-soft [&_a]:text-clay"}`} dangerouslySetInnerHTML={{ __html: it.text }} />
          </li>
        ))}
      </ul>
    </div>
  );
}

const isProse = (n?: Node) => n?.t === "p" || n?.t === "h3" || n?.t === "ul" || n?.t === "ol";

/* Splits a body into column content and full-width card rows, keeping the original order */
export function splitBody(nodes: Node[]) {
  const parts: ({ wide: false; nodes: Node[] } | { wide: true; set: SetName })[] = [];
  for (const n of nodes) {
    const last = parts.at(-1);
    if (n.t === "cards") parts.push({ wide: true, set: n.set });
    else if (n.t === "links") continue;
    else if (last && !last.wide) last.nodes.push(n);
    else parts.push({ wide: false, nodes: [n] });
  }
  return parts;
}

export function Column({ nodes, light }: { nodes: Node[]; light?: boolean }) {
  const out: ReactNode[] = [];
  for (let i = 0; i < nodes.length; i++) {
    const n = nodes[i];
    if (isProse(n)) {
      const run = [n];
      while (isProse(nodes[i + 1])) run.push(nodes[++i]);
      out.push(<Prose key={i} nodes={run} />);
    } else if (n.t === "figures") out.push(<Figures key={i} title={n.title} items={n.items} light={light} />);
    else if (n.t === "accordion") {
      // neighbouring lists read as one, with a single line between rows
      const items = [...n.items];
      for (let next = nodes[i + 1]; next?.t === "accordion"; next = nodes[++i + 1]) items.push(...next.items);
      out.push(<Accordion key={i} items={items} light={light} />);
    }
    else if (n.t === "tags") out.push(<div key={i} data-rv><RowLinks items={n.items} light={light} /></div>);
    else if (n.t === "video")
      out.push(<iframe key={i} src={`https://www.youtube-nocookie.com/embed/${n.id}?rel=0`} title="Video tour" loading="lazy" allow="encrypted-media; picture-in-picture; fullscreen" className="aspect-video w-full rounded-[18px] bg-night" />);
    else if (n.t === "map") out.push(<iframe key={i} src={n.src} title="Map" loading="lazy" className="h-[320px] w-full rounded-[18px] bg-mist" />);
    else if (n.t === "img")
      out.push(<div key={i} data-pic className="overflow-hidden rounded-[18px]"><Photo src={n.src} alt={n.alt} sizes="(min-width: 900px) 700px, 100vw" className="max-h-[420px] w-full" /></div>);
  }
  return <div className="flex min-w-0 flex-col gap-7 lg:gap-9">{out}</div>;
}

export function CardRail({ set, current, head, light }: { set: SetName; current: string; head?: ReactNode; light?: boolean }) {
  return (
    <Rail label={railLabel[set]} head={head} light={light}>
      {cards[set].filter((c) => c.href !== current).map((c) => (
        <PhotoCard key={c.href} href={c.href} img={c.img} title={c.title} className="h-[230px] w-[280px] flex-none snap-start lg:h-[360px] lg:w-[300px]" />
      ))}
    </Rail>
  );
}
