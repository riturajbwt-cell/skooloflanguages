import { ArrowLeft, ArrowUpRight } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { blogPosts } from "@/components/blog-posts";
import { blogId, coursesId, pageWidth } from "@/components/site-content";

export function generateStaticParams() {
  return blogPosts.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) return {};
  return { title: `${post.title} | Skool of Languages`, description: post.description };
}

export default async function BlogArticle({ params }: PageProps<"/blog/[slug]">) {
  const { slug } = await params;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();

  return (
    <main className="min-h-dvh bg-[#fbf4e9] text-[#27172d]">
      <div className={`${pageWidth} pt-5 pb-14 sm:pt-8 sm:pb-21`}>
        <Link href={`/#${blogId}`} className="inline-flex min-h-11 items-center gap-2.5 text-sm font-bold text-[#71496a] hover:underline focus-visible:outline-2 focus-visible:outline-offset-4">
          <ArrowLeft size={17} aria-hidden="true" /> Back to Learning Journal
        </Link>

        <article className="mx-auto mt-7 max-w-[54rem] sm:mt-12">
          <header className={`rounded-lg px-5 py-8 sm:px-10 sm:py-13 ${post.tone}`}>
            <p className="mb-4 text-[0.7rem] font-extrabold tracking-[0.14em] uppercase">{post.category}</p>
            <h1 className="max-w-[17ch] font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.9] tracking-[-0.04em]">{post.title}</h1>
            <p className="mt-5 max-w-[34rem] text-base leading-7">{post.description}</p>
          </header>

          <div className="relative mt-5 aspect-[1.65] overflow-hidden rounded-lg sm:mt-7">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              sizes="(min-width: 960px) 864px, calc(100vw - 32px)"
              className="object-cover"
            />
          </div>

          <div className="mx-auto mt-8 max-w-[39rem] space-y-7 sm:mt-12 sm:space-y-9">
            {post.sections.map((section) => (
              <section key={section.title}>
                <h2 className="font-display text-[clamp(1.9rem,4vw,2.8rem)] leading-none">{section.title}</h2>
                <p className="mt-3 text-[0.98rem] leading-7 text-[#614e61]">{section.text}</p>
              </section>
            ))}
            <Link href={`/#${coursesId}`} className="inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#583555] px-4 text-sm font-bold text-paper hover:bg-[#422740] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#71496a]">
              Explore language courses <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </article>
      </div>
    </main>
  );
}
