"use client";

import { ArrowUp, ArrowUpRight } from "lucide-react";
import { useEffect, useRef } from "react";
import {
  blogId,
  contact,
  contactId,
  coursesId,
  enterpriseId,
  enterpriseQuote,
  pageWidth,
} from "./site-content";
import { MenuButton } from "./site-header";

function RollingChars({ text }: { text: string }) {
  const chars = Array.from(text);

  return (
    <span className="relative inline-block leading-[1.2]">
      <span className="sr-only">{text}</span>
      <span aria-hidden="true" className="inline-flex">
        {chars.map((char, index) => (
          <span
            key={`${index}-${char}`}
            className="relative inline-block overflow-hidden"
          >
            <span
              style={{ transitionDelay: `${index * 15}ms` }}
              className="block motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/link:-translate-y-full motion-safe:group-focus-visible/link:-translate-y-full"
            >
              {char === " " ? "\u00a0" : char}
            </span>
            <span
              style={{ transitionDelay: `${index * 15}ms` }}
              className="absolute top-full left-0 block text-nav-gold motion-safe:transition-transform motion-safe:duration-400 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/link:-translate-y-full motion-safe:group-focus-visible/link:-translate-y-full"
            >
              {char === " " ? "\u00a0" : char}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}

function SectionBadge({ number, label }: { number: string; label: string }) {
  return (
    <div className="mb-5 inline-flex items-center gap-1">
      <span className="grid size-7.5 place-items-center rounded-[2px] border border-white/10 bg-white/7 text-xs font-bold text-nav-gold tabular-nums">
        {number}
      </span>
      <span className="inline-flex h-7.5 items-center rounded-full border border-white/10 bg-white/7 px-3.5 text-xs font-semibold text-nav-muted">
        {label}
      </span>
    </div>
  );
}

function MarqueeWordmark() {
  return (
    <span className="inline-flex shrink-0 items-baseline gap-10 pr-10 sm:gap-16 sm:pr-16">
      <span className="pt-[0.04em] pb-[0.14em] font-display text-[clamp(5.25rem,15.5vw,13.5rem)] leading-[1.12] tracking-[-0.04em] whitespace-nowrap text-paper">
        Skool of <em className="text-nav-gold">Languages</em>
      </span>
      <span aria-hidden="true" className="size-3 shrink-0 self-center rounded-full bg-gold/80 sm:size-4" />
    </span>
  );
}

export function SiteFooter() {
  const trackRef = useRef<HTMLDivElement>(null);
  const unitRef = useRef<HTMLDivElement>(null);
  const hoveredRef = useRef(false);

  useEffect(() => {
    const track = trackRef.current;
    const unit = unitRef.current;
    if (!track || !unit) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let offset = 0;
    let speedFactor = 1;
    let lastTime = performance.now();
    const basePxPerSec = 78;

    function tick(now: number) {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (!motion.matches && !document.hidden) {
        const targetFactor = hoveredRef.current ? 0.3 : 1;
        speedFactor += (targetFactor - speedFactor) * 0.08;

        const loopWidth = unit?.offsetWidth ?? 0;
        if (loopWidth > 0) {
          offset = (offset + basePxPerSec * speedFactor * dt) % loopWidth;
          if (track) track.style.transform = `translate3d(${-offset}px, 0, 0)`;
        }
      } else if (motion.matches && track) {
        track.style.transform = "translate3d(0, 0, 0)";
      }

      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  const bigLinkClass = "group/link inline-flex min-h-10 items-center text-[clamp(1.18rem,1.9vw,1.8rem)] leading-[1.2] font-medium tracking-[-0.02em] text-paper focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nav-gold";
  const smallLinkClass = "group/link inline-flex min-h-10 items-center gap-1.5 text-[0.84rem] font-medium text-nav-muted focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-nav-gold";

  return (
    <footer aria-label="Site footer" className="relative isolate overflow-hidden bg-night text-paper">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-96 bg-[radial-gradient(ellipse_at_50%_0%,#381c4c55,transparent_68%)]"
      />

      <div className={`${pageWidth} pt-16 pb-10 sm:pt-22 sm:pb-12 lg:pt-28`}>
        <div className="grid grid-cols-2 gap-x-8 gap-y-12 lg:grid-cols-[auto_auto_1fr] lg:gap-x-18 xl:gap-x-26">
          <nav aria-label="Footer navigation" className="flex flex-col items-start">
            <SectionBadge number="1" label="Menu" />
            <ul role="list" className="flex flex-col items-start gap-2.5">
              <li>
                <a href={`#${enterpriseId}`} className={bigLinkClass}>
                  <RollingChars text="B2B Enterprise" />
                </a>
              </li>
              <li>
                <a href={`#${coursesId}`} className={bigLinkClass}>
                  <RollingChars text="Language Courses" />
                </a>
              </li>
              <li>
                <MenuButton menu="about" className={bigLinkClass}>
                  <RollingChars text="About Us" />
                </MenuButton>
              </li>
              <li>
                <a href={`#${blogId}`} className={bigLinkClass}>
                  <RollingChars text="Learning Journal" />
                </a>
              </li>
              <li>
                <a href={`#${contactId}`} className={bigLinkClass}>
                  <RollingChars text="Contact" />
                </a>
              </li>
            </ul>
          </nav>

          <div className="flex flex-col items-start">
            <SectionBadge number="2" label="Connect" />
            <ul role="list" className="flex flex-col items-start gap-2.5">
              <li>
                <a href={contact.linkedin} className={bigLinkClass}>
                  <RollingChars text="LinkedIn" />
                </a>
              </li>
              <li>
                <a href="/SOL_Company_Profile_v4.pdf" className={bigLinkClass}>
                  <RollingChars text="Company Profile" />
                </a>
              </li>
            </ul>
            <address className="mt-6 max-w-[16rem] text-[0.82rem] leading-6 text-nav-muted/85 not-italic">
              Plot No. 54, Road No. 3, Chaitanya Hills, Meerpet, Hyderabad 500097, India
            </address>
          </div>

          <div className="col-span-2 flex flex-col items-start lg:col-span-1 lg:items-end lg:text-right">
            <SectionBadge number="3" label="Contact" />
            <address className="flex flex-col items-start gap-2.5 not-italic lg:items-end">
              <a href={`mailto:${contact.email}`} className={`${bigLinkClass} wrap-anywhere`}>
                <RollingChars text={contact.email} />
              </a>
              {contact.phones.map(({ label, href }) => (
                <a key={href} href={href} className={bigLinkClass}>
                  <RollingChars text={label} />
                </a>
              ))}
            </address>
          </div>
        </div>
      </div>

      <div
        aria-hidden="true"
        onPointerEnter={(event) => {
          if (event.pointerType !== "touch") hoveredRef.current = true;
        }}
        onPointerLeave={(event) => {
          if (event.pointerType !== "touch") hoveredRef.current = false;
        }}
        className="my-5 w-full overflow-x-clip py-3 select-none sm:my-8 sm:py-4"
      >
        <div
          ref={trackRef}
          className="flex w-max items-center will-change-transform motion-reduce:mx-auto"
        >
          <div ref={unitRef} className="flex shrink-0 items-center">
            <MarqueeWordmark />
          </div>
          <div className="flex shrink-0 items-center motion-reduce:hidden">
            <MarqueeWordmark />
            <MarqueeWordmark />
          </div>
        </div>
      </div>

      <div className={`${pageWidth} pb-8 sm:pb-10`}>
        <div className="flex flex-col gap-5 border-t border-white/14 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <small className="text-[0.82rem] font-medium text-nav-muted">
            © Skool of Languages · Hyderabad, India
          </small>

          <div className="grid grid-cols-2 gap-x-6 gap-y-1 sm:flex sm:flex-wrap sm:items-center sm:gap-x-7">
            <a href={enterpriseQuote} className={smallLinkClass}>
              <RollingChars text="Request a Quote" />
              <ArrowUpRight size={14} aria-hidden="true" className="text-nav-gold/80" />
            </a>
            <a href="/SOL_Company_Profile_v4.pdf" className={smallLinkClass}>
              <RollingChars text="Profile PDF" />
            </a>
            <a href={contact.linkedin} className={smallLinkClass}>
              <RollingChars text="LinkedIn" />
            </a>
            <a href="#top" className={`${smallLinkClass} font-bold text-paper`}>
              <RollingChars text="Back to top" />
              <ArrowUp size={14} aria-hidden="true" className="text-nav-gold transition-transform group-hover/link:-translate-y-0.5" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
