import Link from "next/link";
import { Chevron } from "@/components/icons";
import { Photo } from "@/components/photo";
import { PostCard } from "@/components/post-card";
import { HelpBand } from "@/components/sections";
import { formatDate, posts } from "@/lib/content";
import { meta } from "@/lib/metadata";

export const metadata = meta("/blog", "Blog", "Articles on therapy, recovery and everyday mental health from the team at Sanctuary Mental Health & Wellness.");

export default function Blog() {
  const [first, ...rest] = posts;
  const opening = first.body.flatMap((n) => (n.t === "p" ? [n.html.replace(/<[^>]+>/g, "")] : [])).slice(0, 2).join(" ");
  return (
    <>
      <h1 className="sr-only">Blog</h1>
      <section className="gutter flex flex-col gap-12 bg-sand pt-5 pb-14 lg:gap-16 lg:pt-12 lg:pb-[104px]">
        <Link href={`/blog/${first.slug}`} className="group grid gap-6 rounded-[22px] border border-line bg-white p-3 transition-colors hover:border-edge lg:grid-cols-[minmax(0,1.12fr)_minmax(0,1fr)] lg:gap-14 lg:rounded-[28px] lg:p-5">
          <div className="enter h-[240px] overflow-hidden rounded-[14px] sm:h-[340px] lg:h-auto lg:min-h-[480px] lg:rounded-[18px]">
            <Photo src={first.image} alt="" priority sizes="(min-width: 900px) 640px, 100vw" className="h-full w-full transition-transform duration-600 ease-out-expo group-hover:scale-103" />
          </div>
          <div className="flex flex-col gap-3 px-2 pb-4 lg:justify-center lg:gap-5 lg:py-8 lg:pr-9 lg:pl-0">
            <time dateTime={first.date} className="text-[15px] text-soft">{formatDate(first.date)}</time>
            <h2 className="h2">{first.title}</h2>
            <p className="line-clamp-5 text-soft lg:line-clamp-6 lg:text-[18px] lg:leading-[1.65]">{opening}</p>
            <span className="more">Read article <Chevron /></span>
          </div>
        </Link>
        <ul className="grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-y-14">{rest.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
      </section>
      <HelpBand />
    </>
  );
}
