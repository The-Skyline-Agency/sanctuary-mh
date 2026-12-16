import type { Metadata } from "next";
import { Column } from "@/components/body";
import { PageHero } from "@/components/page-hero";
import { Photo } from "@/components/photo";
import { PostCard } from "@/components/post-card";
import { Heading, WhyAndCallback } from "@/components/sections";
import { crumbs, formatDate, posts } from "@/lib/content";
import { meta } from "@/lib/metadata";

type Props = { params: Promise<{ slug: string }> };
const find = async (params: Props["params"]) => {
  const { slug } = await params;
  return posts.find((p) => p.slug === slug)!;
};

export const dynamicParams = false;
export const generateStaticParams = () => posts.map(({ slug }) => ({ slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const post = await find(params);
  return meta(`/blog/${post.slug}`, post.title, post.description, post.image);
}

export default async function PostPage({ params }: Props) {
  const post = await find(params);
  const at = posts.indexOf(post);
  const related = [1, 2, 3].map((i) => posts[(at + i) % posts.length]);
  return (
    <>
      <PageHero title={post.title} crumbs={crumbs(`/blog/${post.slug}`)} cta={false} meta={<time dateTime={post.date}>{formatDate(post.date)}</time>} />
      <article className="gutter relative z-10 pb-14 lg:pb-[104px]">
        <div className="enter -mt-16 h-[240px] overflow-hidden rounded-[18px] sm:h-[340px] lg:-mt-[120px] lg:h-[540px] lg:rounded-[22px]">
          <Photo src={post.image} alt="" priority sizes="(min-width: 1200px) 1200px, 100vw" className="h-full w-full" />
        </div>
        <div className="mx-auto mt-9 max-w-[720px] lg:mt-16"><Column nodes={post.body} /></div>
      </article>
      <section className="gutter flex flex-col gap-7 bg-white py-14 lg:gap-12 lg:py-[104px]">
        <Heading title="Keep reading" />
        <ul className="grid gap-x-6 gap-y-10 lg:grid-cols-3">{related.map((p) => <PostCard key={p.slug} post={p} />)}</ul>
      </section>
      <WhyAndCallback />
    </>
  );
}
