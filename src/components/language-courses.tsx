"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Laptop, MonitorPlay, UsersRound } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, type PointerEvent } from "react";
import { courseLinks, coursesId, deliveryId, deliveryModes, pageWidth } from "./site-content";

const courseCards = [
  {
    ...courseLinks.custom,
    image: "/images/course-custom.webp",
    action: "Discuss a custom course",
    description: "Build a programme around what you need to do in the language, from workplace conversations to studying abroad.",
  },
  {
    label: "Delivery Modes",
    href: `#${deliveryId}`,
    image: "/images/course-delivery.webp",
    action: "Compare formats",
    description: "Choose live online, hybrid or classroom lessons to fit the way you learn.",
  },
  {
    ...courseLinks.enroll,
    image: "/images/course-enroll.webp",
    action: "Ask about enrollment",
    description: "Tell us your preferred language and current level so we can help you choose a course.",
  },
];
const formatIcons = [Laptop, MonitorPlay, UsersRound];

function CourseCard({ card, featured }: { card: (typeof courseCards)[number]; featured: boolean }) {
  const tip = useRef<HTMLSpanElement>(null);
  const follow = useRef<{ x: ReturnType<typeof gsap.quickTo>; y: ReturnType<typeof gsap.quickTo> } | null>(null);
  const Arrow = card.href.startsWith("#") ? ArrowDownRight : ArrowUpRight;

  useEffect(() => {
    const label = tip.current;
    if (!label) return;
    const motion = gsap.matchMedia();
    motion.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      follow.current = {
        x: gsap.quickTo(label, "x", { duration: 0.32, ease: "power3.out" }),
        y: gsap.quickTo(label, "y", { duration: 0.32, ease: "power3.out" }),
      };
      return () => { follow.current = null; };
    });
    return () => motion.revert();
  }, []);

  function moveLabel(event: PointerEvent<HTMLDivElement>, entering = false) {
    const label = tip.current;
    const cursor = follow.current;
    if (!label || !cursor || event.pointerType !== "mouse") return;
    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    const x = gsap.utils.clamp(0, Math.max(0, width - label.offsetWidth - 24), event.clientX - left + 5);
    const y = gsap.utils.clamp(0, Math.max(0, height - label.offsetHeight - 24), event.clientY - top + 5);
    if (entering) {
      cursor.x(x, x);
      cursor.y(y, y);
    } else {
      cursor.x(x);
      cursor.y(y);
    }
  }

  return (
    <article data-course-card className={`min-w-0 ${featured ? "lg:row-span-2" : ""}`}>
      <a
        href={card.href}
        aria-label={`${card.label} — ${card.action}`}
        className="group/card flex h-full flex-col rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nav-gold"
      >
        <div
          data-course-media
          onPointerEnter={(event) => moveLabel(event, true)}
          onPointerMove={moveLabel}
          className={`group/media relative isolate aspect-[1.42] overflow-hidden rounded-sm bg-[#382737] group-focus-visible/card:[clip-path:none]! sm:aspect-[1.72] ${featured ? "lg:aspect-auto lg:min-h-[34rem] lg:flex-1" : "lg:aspect-[2.06]"}`}
        >
          <div data-course-photo className="absolute inset-0">
            <Image
              src={card.image}
              alt=""
              fill
              sizes="(min-width: 1520px) 760px, (min-width: 1024px) 52vw, (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
              className="object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out motion-safe:group-hover/media:scale-[1.06]"
            />
          </div>
          <span
            ref={tip}
            data-course-tip
            aria-hidden="true"
            className="pointer-events-none absolute top-3 left-3 hidden min-h-10 items-center gap-3 rounded-sm border border-nav-gold/24 bg-[#201328] px-3.5 text-[0.76rem] font-bold whitespace-nowrap text-nav-gold opacity-0 shadow-lg transition-opacity duration-150 [@media(hover:hover)]:inline-flex group-focus-visible/card:transform-none! group-focus-visible/card:opacity-100 group-hover/media:opacity-100"
          >
            {card.action} <Arrow size={15} />
          </span>
        </div>
        <div className="flex items-start justify-between gap-3 border-b border-white/16 pt-4 pb-5 sm:gap-6 sm:pt-5 sm:pb-6">
          <div>
            <h3 className="font-display text-[clamp(1.85rem,3.2vw,3.35rem)] leading-[0.97] tracking-[-0.025em] text-paper">{card.label}</h3>
            <p className="mt-2.5 max-w-[30rem] text-[0.83rem] leading-6 text-nav-muted sm:text-sm">{card.description}</p>
          </div>
          <span aria-hidden="true" className="grid size-10 shrink-0 place-items-center rounded-full border border-nav-gold/28 text-nav-gold transition-colors group-hover/card:bg-nav-gold group-hover/card:text-ink group-focus-visible/card:bg-nav-gold group-focus-visible/card:text-ink sm:size-12">
            <Arrow size={18} strokeWidth={1.6} className="motion-safe:transition-transform motion-safe:group-hover/card:translate-x-0.5" />
          </span>
        </div>
      </a>
    </article>
  );
}

export function LanguageCourses() {
  const section = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = section.current;
    if (!root) return;
    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      root.querySelectorAll("[data-course-card]").forEach((card) => {
        gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: { trigger: card, start: "top 96%", end: "top 62%", scrub: 0.34 },
        })
          .fromTo(card.querySelector("[data-course-media]"), { clipPath: "inset(10% 6% 26% 6% round 0.9rem)" }, {
            clipPath: "inset(0% 0% 0% 0% round 0.25rem)",
          }, 0)
          .fromTo(card.querySelector("[data-course-photo]"), { scale: 1.16 }, { scale: 1 }, 0);
      });
    });
    return () => motion.revert();
  }, []);

  return (
    <section
      ref={section}
      id={coursesId}
      aria-labelledby="courses-heading"
      tabIndex={-1}
      className="scroll-mt-24 bg-[radial-gradient(ellipse_at_12%_0%,#2b1936,transparent_48%),linear-gradient(180deg,#170c24,#140c21)] text-paper outline-none"
    >
      <div className={`${pageWidth} border-t border-white/16 pt-12 pb-15 sm:pt-18 sm:pb-22 lg:pt-23 lg:pb-28`}>
        <div className="grid gap-5 lg:grid-cols-[1.4fr_0.6fr] lg:items-end">
          <h2 id="courses-heading" className="font-display text-[clamp(3.8rem,10.5vw,9rem)] leading-[0.85] tracking-[-0.045em]">
            Language <em className="text-nav-gold">Courses</em>
          </h2>
          <p className="max-w-[24rem] pb-1 text-sm leading-6.5 text-nav-muted sm:text-base sm:leading-7 lg:justify-self-end">
            Learn for work, study or everyday conversation. Choose a programme and a way to learn that fit your goals.
          </p>
        </div>

        <div className="mt-8 grid items-stretch gap-x-6 gap-y-7 sm:mt-11 lg:mt-13 lg:grid-cols-[1.12fr_1fr] xl:gap-x-8">
          {courseCards.map((card, index) => <CourseCard key={card.label} card={card} featured={index === 0} />)}
        </div>

        <div id={deliveryId} tabIndex={-1} className="mt-13 scroll-mt-27 outline-none sm:mt-17 lg:mt-22">
          <h3 className="mb-5 font-display text-[clamp(2rem,4vw,3.6rem)] leading-none text-nav-gold">Delivery Modes</h3>
          <dl className="grid divide-y divide-white/14 border-y border-white/16 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
            {deliveryModes.map((mode, index) => {
              const Icon = formatIcons[index];
              return (
                <div key={mode.label} className="py-4 sm:px-4 sm:py-5 sm:first:pl-0 lg:px-7">
                  <dt className="mb-2 flex items-center gap-2.5 text-sm font-bold text-paper">
                    <Icon size={18} strokeWidth={1.55} className="text-nav-gold" aria-hidden="true" /> {mode.label}
                  </dt>
                  <dd className="max-w-[22rem] text-[0.84rem] leading-6 text-nav-muted">{mode.description}</dd>
                </div>
              );
            })}
          </dl>
        </div>
      </div>
    </section>
  );
}
