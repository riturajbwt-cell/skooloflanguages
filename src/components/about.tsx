"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Minus } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { languageGroups, pageWidth } from "./site-content";

const headline = [["Language", "skills"], ["for", "the", "world", "of", "work."]] as const;
const metrics = [
  { value: languageGroups.reduce((total, group) => total + group.languages.length, 0), label: "Languages & variants" },
  { value: 300, label: "Qualified consultants" },
  { value: 10_000, label: "Students trained", approximate: true },
] as const;
const numberFormat = new Intl.NumberFormat("en-US");

export function About() {
  const section = useRef<HTMLElement>(null);
  const story = useRef<HTMLDivElement>(null);
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);

    motion.add({
      animate: "(prefers-reduced-motion: no-preference)",
      compact: "(max-width: 639px)",
    }, (context) => {
      const { animate, compact } = context.conditions ?? {};
      if (!animate) return;

      const elements = gsap.utils.selector(root);
      const title = elements("[data-about-heading]")[0];
      const wordBases = elements("[data-about-word-base]");
      const wordFills = elements("[data-about-word-fill]");
      const frame = elements("[data-about-frame]")[0];
      const counters = elements("[data-about-counters]")[0];
      const values = elements<HTMLSpanElement>("[data-about-count]");

      gsap.set(wordBases, { opacity: 0.22 });
      gsap.set(wordFills, { opacity: 1 });

      gsap.fromTo(
        wordFills,
        { clipPath: "inset(-25% 100% -30% -8%)" },
        {
          clipPath: "inset(-25% -8% -30% -8%)",
          duration: 0.85,
          stagger: 0.62,
          ease: "none",
          scrollTrigger: {
            trigger: title,
            start: "top 84%",
            end: "bottom 22%",
            scrub: 0.3,
          },
        },
      );

      const progress = { value: 0 };
      function count(to: number) {
        values.forEach((element, index) => {
          const next = numberFormat.format(Math.round(metrics[index].value * to));
          if (element.textContent !== next) element.textContent = next;
        });
      }

      count(0);
      gsap.to(progress, {
        value: 1,
        ease: "power2.out",
        onUpdate: () => count(progress.value),
        scrollTrigger: {
          trigger: counters,
          start: "top 92%",
          end: "top 60%",
          scrub: 0.3,
        },
      });

      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: frame,
          start: "top 96%",
          end: "center 55%",
          scrub: 0.38,
        },
      })
        .fromTo("[data-about-mask]", {
          clipPath: compact
            ? "inset(8% 10% 8% 10% round 2.5rem)"
            : "inset(9% 19% 9% 19% round 7.5rem)",
        }, { clipPath: "inset(0% 0% 0% 0% round 0.75rem)" }, 0)
        .fromTo("[data-about-image]", { scale: 1.14 }, { scale: 1 }, 0);

      return () => count(1);
    });

    return () => motion.revert();
  }, []);

  useEffect(() => {
    if (!expanded) return;

    story.current?.focus({ preventScroll: true });
    story.current?.scrollIntoView({ block: "nearest" });
  }, [expanded]);

  return (
    <section
      id="about-sol"
      ref={section}
      aria-labelledby="about-heading"
      className="relative isolate scroll-mt-24 overflow-hidden bg-[#1a1026] text-paper"
    >
      <div className={`${pageWidth} pt-14 pb-12 sm:pt-20 sm:pb-16 lg:pt-25 lg:pb-22`}>
        <p className="mb-5 flex items-center gap-2.5 text-[0.65rem] font-extrabold tracking-[0.17em] text-[#ffd17e] uppercase sm:mb-7 sm:text-[0.7rem]">
          <span aria-hidden="true" className="h-px w-6 bg-gold/75 sm:w-8" /> About SOL
        </p>

        <h2
          id="about-heading"
          data-about-heading
          className="font-display text-[clamp(3.35rem,10vw,9.2rem)] leading-[0.88] tracking-[-0.045em]"
        >
          <span className="sr-only">{headline.flat().join(" ")}</span>
          {headline.map((words, index) => (
            <span
              key={words[0]}
              aria-hidden="true"
              className={`block ${index === 1 ? "mt-1 text-[#ffd17e] italic sm:ml-[0.64em] sm:mt-0" : ""}`}
            >
              {words.map((word, wordIndex) => (
                <span key={word} className="relative inline-block">
                  <span data-about-word-base>{word}{wordIndex < words.length - 1 ? "\u00a0" : ""}</span>
                  <span data-about-word-fill className="pointer-events-none absolute inset-0 block opacity-0">
                    {word}{wordIndex < words.length - 1 ? "\u00a0" : ""}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h2>

        <div className="mt-7 grid gap-6 lg:mt-9 lg:grid-cols-[1.35fr_0.65fr] lg:items-end lg:gap-12 xl:gap-20">
          <p className="max-w-[30rem] text-[0.95rem] leading-7 text-[#ecdeed] sm:text-[1.03rem] lg:col-start-2 lg:row-start-1 lg:max-w-[26rem] lg:justify-self-end">
            Founded in Hyderabad in 2018, SOL teaches languages the way people use them at work.
            We train learners through colleges and universities and help global teams work across languages.
          </p>
          <dl data-about-counters className="grid grid-cols-3 divide-x divide-white/15 border-y border-white/18 py-3 sm:py-4 lg:col-start-1 lg:row-start-1">
            {metrics.map((metric) => (
              <div key={metric.label} className="flex min-w-0 flex-col items-start gap-1.5 px-2.5 first:pl-0 sm:px-4 lg:px-6">
                <dt className="order-2 text-[0.62rem] leading-tight font-bold text-[#decce6] sm:text-[0.76rem]">
                  {metric.label}
                </dt>
                <dd className="font-display text-[clamp(1.8rem,6vw,4.85rem)] leading-[0.9] tracking-[-0.025em] text-[#fff3db] tabular-nums">
                  <span className="sr-only">{"approximate" in metric ? "About " : ""}{numberFormat.format(metric.value)}</span>
                  <span aria-hidden="true">
                    {"approximate" in metric ? "~" : ""}<span data-about-count>{numberFormat.format(metric.value)}</span>
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <figure data-about-frame className="relative mt-8 aspect-[1.16] sm:mt-11 sm:aspect-[1.65] lg:mt-13 lg:aspect-[1.94]">
          <div data-about-mask className="absolute inset-0 isolate overflow-hidden rounded-xl bg-[#352637] has-[:focus-visible]:[clip-path:inset(0%_round_0.75rem)]!">
            <div data-about-image className="absolute inset-0">
              <Image
                src="/images/sol-about-workshop.webp"
                alt="Adult learners in conversation with an instructor around a table."
                fill
                sizes="(min-width: 1520px) 1440px, (min-width: 1024px) calc(100vw - 80px), (min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)"
                className="object-cover object-[62%_center] sm:object-center"
              />
            </div>
            <div aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#160d1d]/68 via-transparent to-transparent" />
            <button
              type="button"
              aria-controls="about-sol-details"
              aria-expanded={expanded}
              aria-label={expanded ? "Read less about SOL" : "Read more about SOL"}
              onClick={() => setExpanded((open) => !open)}
              className="group absolute bottom-4 left-4 inline-flex min-h-11 cursor-pointer items-center gap-4 rounded-sm bg-[#ffdc9a] px-3.5 text-[0.78rem] font-extrabold text-ink transition-colors hover:bg-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-paper sm:bottom-6 sm:left-6 sm:min-h-12 sm:px-4 lg:bottom-8 lg:left-8"
            >
              {expanded ? "Read less" : "Read more"}
              <ArrowUpRight aria-hidden="true" size={16} className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5 group-aria-expanded:hidden" />
              <Minus aria-hidden="true" size={16} className="hidden group-aria-expanded:block" />
            </button>
          </div>
        </figure>

        <div
          id="about-sol-details"
          ref={story}
          role="region"
          aria-labelledby="about-sol-details-heading"
          tabIndex={-1}
          hidden={!expanded}
          className="mt-5 scroll-mt-24 border-t border-white/18 pt-6 outline-none motion-safe:transition-[opacity,translate] motion-safe:duration-400 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0 sm:mt-7 sm:pt-8"
        >
          <h3 id="about-sol-details-heading" className="mb-5 font-display text-4xl leading-none text-[#ffd17e] sm:text-5xl">
            How we work
          </h3>
          <div className="grid max-w-[65rem] gap-5 text-sm leading-7 text-[#ecdeed] sm:grid-cols-2 sm:gap-10 sm:text-[0.95rem]">
            <p>
              Our instructors teach eight languages in classroom, online and hybrid programmes. Courses build practical
              skills in pronunciation, comprehension and communication for work, study and travel.
            </p>
            <p>
              For global teams, our language consultants provide translation, interpretation and transcription.
              They also support multilingual AI projects through data collection, annotation and human review.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
