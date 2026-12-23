"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { blogPosts } from "./blog-posts";
import { blogId, pageWidth } from "./site-content";

function ArticleCard({ post, featured = false }: {
  post: (typeof blogPosts)[number];
  featured?: boolean;
}) {
  return (
    <article data-blog-card className="min-w-0">
      <Link
        href={`/blog/${post.slug}`}
        aria-label={post.title}
        className={`group/post h-full rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#694561] ${featured ? "flex flex-col" : "grid items-stretch gap-y-4 lg:grid-cols-[0.92fr_1.08fr] lg:gap-x-4 xl:gap-x-6"}`}
      >
        <div
          data-blog-media
          className={`relative isolate overflow-hidden rounded-sm bg-[#e8d9ca] group-focus-visible/post:[clip-path:none]! ${featured ? "aspect-[1.5] lg:aspect-auto lg:min-h-[25rem] lg:flex-1" : "aspect-[1.45] sm:aspect-[1.35] lg:aspect-auto lg:min-h-[11rem]"}`}
        >
          <div data-blog-photo className="absolute inset-0">
            <div data-blog-pan className="absolute inset-0 lg:motion-safe:inset-[-5%]">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                sizes={featured
                  ? "(min-width: 1520px) 810px, (min-width: 1024px) 54vw, calc(100vw - 32px)"
                  : "(min-width: 1520px) 310px, (min-width: 1024px) 22vw, (min-width: 640px) 46vw, calc(100vw - 32px)"}
                className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/post:scale-[1.055]"
              />
            </div>
          </div>
          <span aria-hidden="true" className="absolute right-3 bottom-3 grid size-12 place-items-center rounded-full bg-[#fbf4e9] text-[#3b2540] shadow-lg transition-colors group-hover/post:bg-[#3b2540] group-hover/post:text-[#fbf4e9] sm:right-4 sm:bottom-4">
            <ArrowUpRight size={22} strokeWidth={1.45} className="motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover/post:translate-x-0.5 motion-safe:group-hover/post:-translate-y-0.5" />
          </span>
        </div>

        <div data-blog-copy className={`flex min-w-0 flex-col items-start border-b border-[#452c42]/22 group-focus-visible/post:transform-none! group-focus-visible/post:opacity-100! ${featured ? "pt-5 pb-6 sm:pt-6 sm:pb-7" : "pb-5 lg:justify-center lg:border-b-0 lg:py-2 xl:py-4"}`}>
          <p className="mb-3 flex items-center gap-2 text-[0.64rem] font-bold tracking-[0.14em] text-[#77536f] uppercase sm:text-[0.69rem]">
            <span aria-hidden="true" className="size-1.5 rounded-full bg-[#b37d35]" />
            {post.category}
          </p>
          <h3 className={`font-display tracking-[-0.028em] text-[#27172d] transition-colors group-hover/post:text-[#71496a] ${featured ? "max-w-[18ch] text-[clamp(2.45rem,4.5vw,4.5rem)] leading-[0.93]" : "text-[clamp(1.92rem,3vw,3.1rem)] leading-[0.95] lg:text-[clamp(1.85rem,2.45vw,2.85rem)]"}`}>
            {post.title}
          </h3>
          <p className={`mt-3 text-[#614e61] ${featured ? "max-w-[38rem] text-sm leading-6 sm:text-base sm:leading-7" : "text-[0.83rem] leading-6 sm:text-sm lg:text-[0.82rem] lg:leading-[1.65] xl:text-sm"}`}>
            {post.description}
          </p>
          <span aria-hidden="true" className="mt-4 inline-flex items-center gap-2 text-[0.74rem] font-extrabold text-[#694561]">
            <span className="relative after:absolute after:inset-x-0 after:-bottom-0.5 after:h-px after:origin-left after:scale-x-0 after:bg-current after:transition-transform after:duration-300 group-hover/post:after:scale-x-100">Read article</span>
          </span>
        </div>
      </Link>
    </article>
  );
}

export function BlogSection() {
  const section = useRef<HTMLElement>(null);
  const [featured, ...posts] = blogPosts;

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: {
          trigger: "[data-blog-heading]",
          start: "top 96%",
          end: "top 54%",
          scrub: 0.4,
        },
      })
        .fromTo("[data-blog-title]", { yPercent: 106, rotation: 5 }, {
          yPercent: 0, rotation: 0, stagger: 0.24,
        }, 0)
        .fromTo("[data-blog-intro]", { opacity: 0.35, y: 22 }, { opacity: 1, y: 0 }, 0.24)
        .fromTo("[data-blog-rule]", { scaleX: 0 }, { scaleX: 1 }, 0.15);

      root.querySelectorAll<HTMLElement>("[data-blog-card]").forEach((card) => {
        gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: {
            trigger: card,
            start: "top 98%",
            end: "top 57%",
            scrub: 0.42,
          },
        })
          .fromTo(card.querySelector("[data-blog-media]"), {
            clipPath: "inset(6% 10% 44% 10% round 1.4rem)",
          }, {
            clipPath: "inset(0% 0% 0% 0% round 0.25rem)",
          }, 0)
          .fromTo(card.querySelector("[data-blog-photo]"), { scale: 1.16, yPercent: 4 }, { scale: 1, yPercent: 0 }, 0)
          .fromTo(card.querySelector("[data-blog-copy]"), { opacity: 0.28, y: 22 }, { opacity: 1, y: 0 }, 0.15);
      });
    });

    motion.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll<HTMLElement>("[data-blog-media]").forEach((frame) => {
        gsap.fromTo(frame.querySelector("[data-blog-pan]"), { yPercent: 3.5 }, {
          yPercent: -3.5,
          ease: "none",
          scrollTrigger: {
            trigger: frame,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.55,
          },
        });
      });
    });
    return () => motion.revert();
  }, []);

  return (
    <section
      ref={section}
      id={blogId}
      aria-labelledby="blog-heading"
      tabIndex={-1}
      className="group/blog scroll-mt-24 bg-[#fbf4e9] text-[#27172d] outline-none"
    >
      <div className={`${pageWidth} pt-12 pb-15 sm:pt-18 sm:pb-22 lg:pt-24 lg:pb-26`}>
        <div data-blog-heading className="relative grid gap-4 pb-7 sm:gap-8 sm:pb-9 lg:grid-cols-[1fr_0.36fr] lg:items-end">
          <h2 id="blog-heading" aria-label="Learning Journal" className="flex flex-wrap items-baseline gap-x-[0.12em] font-display text-[clamp(3.6rem,9.5vw,8.8rem)] leading-[0.83] tracking-[-0.045em]">
            <span aria-hidden="true" className="block overflow-hidden px-[0.025em] pt-[0.08em] pb-[0.2em]">
              <span data-blog-title className="block origin-bottom-left group-target/blog:transform-none!">Learning</span>
            </span>
            <span aria-hidden="true" className="block overflow-hidden px-[0.04em] pt-[0.08em] pb-[0.2em]">
              <em data-blog-title className="block origin-bottom-left text-[#71496a] group-target/blog:transform-none!">Journal</em>
            </span>
          </h2>
          <p data-blog-intro className="max-w-[24rem] pb-1 text-sm leading-6 text-[#614e61] group-target/blog:transform-none! group-target/blog:opacity-100! sm:text-base sm:leading-7">
            Practical reading for choosing a course and making the most of your lessons.
          </p>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[#452c42]/12">
            <span data-blog-rule className="block h-full origin-left bg-[#71496a]/55" />
          </span>
        </div>

        <div className="mt-7 grid gap-y-8 sm:mt-9 lg:grid-cols-[1.18fr_0.82fr] lg:gap-x-9 xl:gap-x-12">
          <ArticleCard post={featured} featured />
          <div className="grid gap-x-6 gap-y-7 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-2 lg:gap-y-6 lg:divide-y lg:divide-[#452c42]/22 lg:[&>article:last-child]:pt-6">
            {posts.map((post) => <ArticleCard key={post.slug} post={post} />)}
          </div>
        </div>
      </div>
    </section>
  );
}
