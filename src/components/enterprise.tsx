"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight, AudioLines, BrainCircuit, BriefcaseBusiness, Database, GraduationCap,
  Languages, ListChecks, MapPin, MessagesSquare, ScanLine, SpellCheck, type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { enterpriseAnchor, enterpriseId, enterpriseQuote, enterpriseServices, pageWidth } from "./site-content";

const chapterDesign: Record<string, { icon: LucideIcon; accent: string }> = {
  genai: { icon: BrainCircuit, accent: "& Evaluation" },
  localization: { icon: Languages, accent: "& Language Ops" },
  "corporate-training": { icon: BriefcaseBusiness, accent: "Training" },
  "academic-partnerships": { icon: GraduationCap, accent: "Partnerships" },
  "voice-support": { icon: AudioLines, accent: "Support" },
};
const capabilityIcons: Record<string, LucideIcon> = {
  rlhf: ListChecks,
  mtpe: SpellCheck,
  "multimodal-capture": ScanLine,
  mapping: MapPin,
  "data-entry": Database,
  translation: Languages,
  interpretation: MessagesSquare,
  transcription: AudioLines,
};
const artworkPath = (id: string) => `/images/enterprise-${id}.webp`;
const firstService = enterpriseServices[0];
const finalService = enterpriseServices[enterpriseServices.length - 1];
const artworkSwitch = 185;

export function Enterprise() {
  const section = useRef<HTMLElement>(null);
  const [activeService, setActiveService] = useState(firstService.id);
  const activeIndex = enterpriseServices.findIndex(({ id }) => id === activeService);

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const elements = gsap.utils.selector(root);
    const motion = gsap.matchMedia(root);

    motion.add("(min-width: 1024px)", () => {
      enterpriseServices.forEach((service) => {
        const activate = (trigger: ScrollTrigger) => {
          if (trigger.isActive) setActiveService(service.id);
        };
        ScrollTrigger.create({
          trigger: `#${enterpriseAnchor(service.id)}`,
          start: `top ${artworkSwitch}px`,
          end: `bottom ${artworkSwitch}px`,
          onToggle: activate,
          onRefresh: activate,
          onLeaveBack: service === firstService ? () => setActiveService(firstService.id) : undefined,
        });
      });
    });

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-enterprise-title-line]", { clipPath: "inset(-14% -4% 58% -4%)", opacity: 0.5 }, {
        clipPath: "inset(-14% -4% -22% -4%)",
        opacity: 1,
        stagger: 0.18,
        ease: "none",
        scrollTrigger: { trigger: "[data-enterprise-intro]", start: "top 91%", end: "top 45%", scrub: 0.35 },
      });

      elements<HTMLElement>("[data-enterprise-chapter-heading]").forEach((chapter) => {
        gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: { trigger: chapter, start: "top 96%", end: "top 63%", scrub: 0.35 },
        })
          .fromTo(chapter.querySelector("[data-enterprise-rule]"), { scaleX: 0.04 }, { scaleX: 1 }, 0)
          .fromTo(chapter.querySelector("[data-enterprise-emblem]"), { scale: 0.72, opacity: 0.25 }, { scale: 1, opacity: 1 }, 0)
          .fromTo(chapter.querySelectorAll("[data-enterprise-chapter-line]"), { clipPath: "inset(-18% -5% 75% -5%)", opacity: 0.45 }, {
            clipPath: "inset(-18% -5% -24% -5%)",
            opacity: 1,
            stagger: 0.2,
          }, 0.2)
          .fromTo(chapter.querySelector("p"), { y: 18, opacity: 0.3 }, { y: 0, opacity: 1 }, 0.5);
      });

      elements<HTMLElement>("[data-enterprise-reveal]").forEach((item) => {
        gsap.fromTo(item, { y: 24, opacity: 0.22 }, {
          y: 0,
          opacity: 1,
          ease: "none",
          scrollTrigger: { trigger: item.parentElement, start: "top 95%", end: "top 72%", scrub: 0.3 },
        });
      });
    });

    motion.add("(max-width: 1023px) and (prefers-reduced-motion: no-preference)", () => {
      elements<HTMLElement>("[data-enterprise-art-mobile]").forEach((art) => {
        gsap.timeline({
          defaults: { duration: 1, ease: "none" },
          scrollTrigger: { trigger: art, start: "top 97%", end: "top 56%", scrub: 0.3 },
        })
          .fromTo(art, { clipPath: "inset(7% 8% 43% 8% round 1.5rem)" }, {
            clipPath: "inset(0% 0% 0% 0% round 0.75rem)",
          }, 0)
          .fromTo(art.querySelector("img"), { scale: 1.16 }, { scale: 1 }, 0);
      });
    });

    motion.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.fromTo("[data-enterprise-progress]", { scaleX: 0 }, {
        scaleX: 1,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-enterprise-showcase]",
          start: `top ${artworkSwitch}px`,
          endTrigger: `#${enterpriseAnchor(finalService.id)}`,
          end: `top ${artworkSwitch}px`,
          scrub: 0.45,
        },
      });
    });

    return () => motion.revert();
  }, []);

  return (
    <section
      ref={section}
      id={enterpriseId}
      aria-labelledby="enterprise-heading"
      tabIndex={-1}
      className="relative isolate scroll-mt-24 bg-[linear-gradient(180deg,#1a1026_0%,#140b1d_21%,#140b1d_87%,#170c24_100%)] text-paper outline-none"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[48rem] bg-[radial-gradient(ellipse_at_14%_31%,#49244975,transparent_62%)]" />

      <div className={`${pageWidth} pt-8 pb-12 sm:pt-11 sm:pb-16 lg:pt-12 lg:pb-22`}>
        <div data-enterprise-intro className="grid gap-4 border-t border-white/18 pt-9 sm:gap-5 sm:pt-14 lg:grid-cols-[1.45fr_0.55fr] lg:items-end lg:gap-10 lg:pt-18">
          <h2 id="enterprise-heading" className="font-display text-[clamp(2.75rem,8.4vw,7.8rem)] leading-[0.83] tracking-[-0.045em]">
            <span data-enterprise-title-line className="block pb-[0.13em]">B2B Enterprise</span>
            {" "}
            <em data-enterprise-title-line className="block pb-[0.16em] text-nav-gold sm:ml-[0.44em]">Solutions</em>
          </h2>
          <p className="max-w-[30rem] pb-1 text-sm leading-6.5 text-nav-muted sm:text-base sm:leading-7 lg:max-w-[24rem]">
            Language specialists for multilingual AI projects, global operations and training. Find the right support for your team or institution.
          </p>
        </div>

        <div data-enterprise-showcase className="mt-8 lg:mt-13 lg:grid lg:grid-cols-[1.08fr_1fr] lg:items-start lg:gap-12 xl:gap-18">
          <div className="hidden lg:sticky lg:top-27 lg:block lg:self-start">
            <div className="relative isolate aspect-4/3 max-h-[calc(100svh-11rem)] overflow-hidden rounded-t-xl border border-white/14 bg-[#1a0e20]">
              {enterpriseServices.map((service) => (
                <div
                  key={service.id}
                  data-enterprise-art={service.id}
                  data-active={activeService === service.id}
                  className="absolute inset-0 opacity-0 data-[active=true]:z-10 data-[active=true]:opacity-100 motion-safe:scale-[1.075] motion-safe:transition-[opacity,scale] motion-safe:delay-190 motion-safe:duration-500 motion-safe:ease-out motion-safe:data-[active=true]:animate-enterprise-art-reveal motion-safe:data-[active=true]:scale-100 motion-safe:data-[active=true]:delay-0"
                >
                  <Image src={artworkPath(service.id)} alt="" fill sizes="(min-width: 1520px) 710px, calc((100vw - 8rem) / 2)" className="object-cover" />
                </div>
              ))}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-px bg-white/16">
                <div data-enterprise-progress className="h-full origin-left bg-linear-to-r from-marigold to-nav-gold motion-reduce:hidden" />
              </div>
            </div>
            <nav aria-label="Enterprise services" className="relative isolate grid grid-cols-5 rounded-b-xl border-x border-b border-white/12 bg-[#21132b] p-1">
              <div aria-hidden="true" className="pointer-events-none absolute inset-1 -z-10">
                <span
                  className="absolute inset-y-0 left-0 w-1/5 rounded-md border-b border-nav-gold/45 bg-linear-to-t from-[#543349] to-[#302039] motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-[cubic-bezier(.22,1,.36,1)]"
                  style={{ transform: `translateX(${activeIndex * 100}%)` }}
                />
              </div>
              {enterpriseServices.map((service) => (
                <a
                  key={service.id}
                  href={`#${enterpriseAnchor(service.id)}`}
                  aria-current={activeService === service.id ? "location" : undefined}
                  aria-label={service.label}
                  className="grid min-h-11 place-items-center rounded-md px-0.5 text-center text-[0.66rem] font-bold text-nav-muted transition-colors hover:bg-white/8 hover:text-paper focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nav-gold aria-[current=location]:text-nav-gold xl:text-[0.71rem]"
                >
                  {service.shortLabel}
                </a>
              ))}
            </nav>
          </div>

          <div>
            {enterpriseServices.map((service) => {
              const { icon: Icon, accent } = chapterDesign[service.id] ?? { icon: Languages, accent: "" };
              const title = accent ? service.label.slice(0, -accent.length).trimEnd() : service.label;
              return (
                <article
                  key={service.id}
                  id={enterpriseAnchor(service.id)}
                  aria-labelledby={`${enterpriseAnchor(service.id)}-title`}
                  data-enterprise-service={service.id}
                  tabIndex={-1}
                  className="group/chapter min-w-0 scroll-mt-27 pb-10 outline-none last:border-b last:border-white/16 sm:pb-14 lg:pb-18 lg:last:flex lg:last:min-h-[min(39vw,37rem,calc(100svh-7.5rem))] lg:last:flex-col lg:last:pb-8"
                >
                  <div data-enterprise-art-mobile className="relative mb-6 aspect-4/3 overflow-hidden rounded-xl border border-white/12 bg-[#1a0e20] sm:mb-8 sm:aspect-[1.65] lg:hidden">
                    <Image src={artworkPath(service.id)} alt="" fill sizes="(min-width: 640px) calc(100vw - 48px), calc(100vw - 32px)" className="object-cover" />
                  </div>

                  <div data-enterprise-chapter-heading className="relative pt-5 sm:pt-7 lg:pt-9">
                    <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-white/12">
                      <div data-enterprise-rule className="h-full origin-left bg-linear-to-r from-nav-gold/70 via-nav-gold/22 to-transparent" />
                    </div>
                    <span
                      data-enterprise-emblem
                      aria-hidden="true"
                      className="mb-4 grid size-11 place-items-center rounded-xl border border-nav-gold/26 bg-[radial-gradient(ellipse_at_0%_0%,#50344a,#22142c_75%)] text-nav-gold group-target/chapter:opacity-100! sm:mb-5 sm:size-13"
                    >
                      <Icon size={21} strokeWidth={1.4} />
                    </span>
                    <h3
                      id={`${enterpriseAnchor(service.id)}-title`}
                      aria-label={service.label}
                      className="font-display text-[clamp(2.65rem,4.65vw,4.85rem)] leading-[0.91] tracking-[-0.034em]"
                    >
                      <span data-enterprise-chapter-line className="block group-target/chapter:[clip-path:none]! group-target/chapter:opacity-100!">{title}</span>
                      {" "}
                      {accent && <em data-enterprise-chapter-line className="block text-nav-gold group-target/chapter:[clip-path:none]! group-target/chapter:opacity-100!">{accent}</em>}
                    </h3>
                    <p className="mt-4 max-w-[36rem] text-sm leading-6.5 text-nav-muted group-target/chapter:transform-none! group-target/chapter:opacity-100! sm:text-base sm:leading-7 lg:mt-5">{service.description}</p>
                  </div>

                  {service.capabilities && (
                    <ul role="list" className="mt-6 border-y border-white/15 sm:mt-7 lg:mt-8">
                      {service.capabilities.map((item) => {
                        const CapabilityIcon = capabilityIcons[item.id] ?? Icon;
                        return (
                          <li
                            key={item.id}
                            id={enterpriseAnchor(item.id)}
                            tabIndex={-1}
                            className="group/capability relative scroll-mt-27 border-b border-white/12 outline-none last:border-b-0 target:bg-[#332039] focus-visible:bg-[#332039]"
                          >
                            <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-linear-to-r from-nav-gold/9 via-white/4 to-transparent opacity-0 transition-opacity duration-350 group-hover/capability:opacity-100" />
                            <div data-enterprise-reveal className="relative grid grid-cols-[2.25rem_minmax(0,1fr)] items-start gap-x-3 px-2 py-4 group-target/capability:transform-none! group-target/capability:opacity-100! group-focus-within/capability:transform-none! group-focus-within/capability:opacity-100! sm:px-3 sm:py-5">
                              <span aria-hidden="true" className="grid size-9 place-items-center rounded-lg border border-white/12 bg-[#211529] text-nav-gold transition-colors duration-300 group-hover/capability:border-nav-gold/40 group-hover/capability:bg-[#3c2944] motion-safe:transition-[background-color,border-color,transform] motion-safe:group-hover/capability:scale-110">
                                <CapabilityIcon size={16} strokeWidth={1.55} />
                              </span>
                              <div className="min-w-0 xl:grid xl:grid-cols-[minmax(0,0.9fr)_minmax(0,1.15fr)] xl:items-baseline xl:gap-x-5">
                                <h4 className="font-display text-[1.36rem] leading-tight tracking-[-0.013em] text-paper sm:text-[1.5rem]">{item.label}</h4>
                                <p className="mt-1 text-[0.82rem] leading-5.5 text-nav-muted sm:text-[0.86rem] sm:leading-6 xl:mt-0">{item.description}</p>
                              </div>
                            </div>
                          </li>
                        );
                      })}
                    </ul>
                  )}

                  {service.applications && (
                    <ul role="list" className="mt-6 grid gap-px border-y border-white/15 sm:grid-cols-2 sm:divide-x sm:divide-white/12">
                      {service.applications.map((application) => (
                        <li key={application} className="border-b border-white/12 last:border-b-0 sm:border-b-0">
                          <div data-enterprise-reveal className="flex items-start gap-3 px-2 py-4 text-sm leading-6 text-[#ead9e9] sm:px-3 sm:py-5">
                            <span aria-hidden="true" className="mt-2.5 size-1.5 shrink-0 rounded-full bg-nav-gold" /> {application}
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}

                  {service === finalService && (
                    <div className="pt-7 lg:mt-auto lg:pt-9">
                      <a data-enterprise-reveal href={enterpriseQuote} aria-labelledby="enterprise-project-cta" className="group/inquiry flex items-center justify-between gap-3 rounded-xl border border-nav-gold/24 bg-[radial-gradient(ellipse_at_top_left,#402744,#1d1127_78%)] p-4 focus-visible:transform-none! focus-visible:opacity-100! focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nav-gold sm:p-5 lg:p-6">
                        <span>
                          <span id="enterprise-project-cta" className="block font-display text-[1.8rem] leading-none tracking-[-0.02em] text-nav-gold sm:text-[2.3rem]">Discuss your project</span>
                          <span className="mt-2 block max-w-[28rem] text-[0.8rem] leading-5.5 text-nav-muted sm:text-sm sm:leading-6">Tell us which languages you need, what you’re delivering and when.</span>
                        </span>
                        <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-full bg-nav-gold text-ink transition-colors group-hover/inquiry:bg-paper sm:size-13">
                          <ArrowUpRight size={20} strokeWidth={1.5} className="motion-safe:transition-transform motion-safe:duration-350 motion-safe:group-hover/inquiry:translate-x-0.5 motion-safe:group-hover/inquiry:-translate-y-0.5" />
                        </span>
                      </a>
                    </div>
                  )}
                </article>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
