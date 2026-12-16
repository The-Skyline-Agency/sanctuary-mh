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

/* A list where every item opens with a percentage ("Over 60% of people...") reads better as figures */
const figure = /^(Over )?(\d+(?:\.\d+)?)% (of .+)$/;
const isFigures = (n?: Node) => n?.t === "ul" && n.items.length > 1 && n.items.every((html) => figure.test(html));

function Figures({ items, light }: { items: string[]; light?: boolean }) {
  return (
    <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
      {items.map((html) => {
        const [, over, n, text] = html.match(figure)!;
        return (
          <li key={html} data-rv className={`flex flex-col gap-2.5 rounded-[18px] border p-5 lg:gap-3 lg:p-7 ${light ? "border-white/20 bg-white/10" : "border-line bg-[#fbf9f4]"}`}>
            <span className={`flex items-baseline gap-2 font-serif text-[48px] leading-none font-medium lg:text-[60px] ${light ? "text-peach" : "text-clay"}`}>
              {over && <span className="text-[20px] lg:text-[24px]">{over.trim()}</span>}
              <span><span data-count={n}>{n}</span>%</span>
            </span>
            <span className={`leading-[1.5] lg:text-[17px] ${light ? "" : "text-soft"}`} dangerouslySetInnerHTML={{ __html: text }} />
          </li>
        );
      })}
    </ul>
  );
}

const isProse = (n?: Node) => !isFigures(n) && (n?.t === "p" || n?.t === "h3" || n?.t === "ul" || n?.t === "ol");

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
    } else if (n.t === "ul") out.push(<Figures key={i} items={n.items} light={light} />);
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

export function CardRail({ set, current, light }: { set: SetName; current: string; light?: boolean }) {
  return (
    <Rail label={railLabel[set]} light={light}>
      {cards[set].filter((c) => c.href !== current).map((c) => (
        <PhotoCard key={c.href} href={c.href} img={c.img} title={c.title} className="h-[230px] w-[280px] flex-none snap-start lg:h-[360px] lg:w-[300px]" />
      ))}
    </Rail>
  );
}
