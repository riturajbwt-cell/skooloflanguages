"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { languageGroups, languagesId, pageWidth } from "./site-content";

type Language = (typeof languageGroups)[number]["languages"][number];

const letterforms: Record<Language, { glyph: string; lang: string }> = {
  English: { glyph: "A", lang: "en" },
  French: { glyph: "É", lang: "fr" },
  German: { glyph: "ß", lang: "de" },
  Italian: { glyph: "È", lang: "it" },
  Portuguese: { glyph: "Ã", lang: "pt" },
  Russian: { glyph: "Я", lang: "ru" },
  Spanish: { glyph: "Ñ", lang: "es" },
  "Spanish (Latin)": { glyph: "¿", lang: "es-419" },
  Arabic: { glyph: "ب", lang: "ar" },
  "Arabic (Modern Standard)": { glyph: "ع", lang: "ar" },
  "Chinese (Simplified)": { glyph: "汉", lang: "zh-Hans" },
  Japanese: { glyph: "あ", lang: "ja" },
  Korean: { glyph: "한", lang: "ko" },
  Urdu: { glyph: "پ", lang: "ur" },
  Bengali: { glyph: "অ", lang: "bn" },
  Gujarati: { glyph: "અ", lang: "gu" },
  Hindi: { glyph: "अ", lang: "hi" },
  Kannada: { glyph: "ಅ", lang: "kn" },
  Malayalam: { glyph: "അ", lang: "ml" },
  Marathi: { glyph: "म", lang: "mr" },
  Sanskrit: { glyph: "व", lang: "sa" },
  "Sanskrit (Devanagari)": { glyph: "स", lang: "sa-Deva" },
  Tamil: { glyph: "அ", lang: "ta" },
  Telugu: { glyph: "అ", lang: "te" },
};

const positions = [
  { x: 0.16, y: 0.25, tilt: -15, depth: 1.11 },
  { x: 0.49, y: 0.17, tilt: 7, depth: 0.86 },
  { x: 0.83, y: 0.22, tilt: 15, depth: 1.03 },
  { x: 0.19, y: 0.75, tilt: 12, depth: 0.93 },
  { x: 0.53, y: 0.79, tilt: -9, depth: 0.88 },
  { x: 0.84, y: 0.72, tilt: -17, depth: 1.13 },
];
const languages = languageGroups.flatMap((group) =>
  group.languages.map((name) => ({ name, ...letterforms[name] })),
);

// Match a gradual approach to the foreground, then accelerate past the viewer.
function flightEase(progress: number) {
  return (0.8 * progress + 1.8 * progress ** 3) / 2.6;
}

export function LanguagesOffered() {
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = runway.current;
    const scene = stage.current;
    if (!track || !scene) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(scene);
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const field = scene.querySelector<HTMLElement>("[data-language-field]");
      if (!field) return;

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: track,
          start: "top 64%",
          end: "bottom bottom",
          scrub: 0.7,
          invalidateOnRefresh: true,
        },
      });
      const layers = field.querySelectorAll<HTMLElement>("[data-language-flight]");

      layers.forEach((layer, index) => {
        const slotIndex = index % positions.length;
        const { x, y, tilt, depth } = positions[slotIndex];
        const wave = Math.floor(index / positions.length);
        const enter = wave * 1.95 + slotIndex * 0.085;
        const duration = 2.48;
        const radialX = () => (x - 0.5) * field.clientWidth;
        const radialY = () => (y - 0.5) * field.clientHeight;

        timeline
          .fromTo(layer, {
            x: () => -radialX() * 0.86,
            y: () => -radialY() * 0.86,
            scale: 0.16,
            rotation: -tilt * 0.7,
            rotationY: tilt * 2.6,
          }, {
            x: () => radialX() * 1.8,
            y: () => radialY() * 1.8,
            scale: () => (field.clientWidth < 640 ? 1 : depth) * 2.8,
            rotation: tilt * 1.2,
            rotationY: -tilt * 2,
            duration,
            ease: flightEase,
            immediateRender: true,
          }, enter)
          .fromTo(layer, { opacity: 0 }, {
            opacity: 1,
            duration: 0.72,
            ease: "sine.out",
            immediateRender: true,
          }, enter)
          .to(layer, { opacity: 0, duration: 0.54, ease: "sine.inOut" }, enter + duration - 0.54);
      });

      const sequenceLength = timeline.duration();
      timeline
        .fromTo("[data-language-scene-title]", {
          yPercent: 112, rotate: 9, opacity: 0.7,
        }, {
          yPercent: 0, rotate: 0, opacity: 1,
          duration: 0.88,
          stagger: 0.32,
          ease: "power2.out",
          immediateRender: true,
        }, 0.12)
        .fromTo("[data-language-scene-halo]", { scale: 0.9, opacity: 0.65 }, {
          scale: 1.3, opacity: 1, duration: sequenceLength * 0.8, ease: "none",
        }, 0)
        .to("[data-language-scene-halo]", { opacity: 0.48, duration: sequenceLength * 0.2, ease: "none" }, sequenceLength * 0.8);
    });
    return () => motion.revert();
  }, []);

  return (
    <section id={languagesId} aria-labelledby="languages-heading" tabIndex={-1} className="scroll-mt-[72px] bg-[#140c21] text-paper outline-none sm:scroll-mt-[86px]">
      <div ref={runway} className="relative motion-safe:h-[max(420svh,145rem)] lg:motion-safe:h-[max(500svh,165rem)]">
        <div
          ref={stage}
          data-language-stage
          className="sticky top-[72px] isolate grid h-[calc(100svh-72px)] place-items-center overflow-hidden bg-[#140c21] sm:top-[86px] sm:h-[calc(100svh-86px)] motion-reduce:relative motion-reduce:top-0 motion-reduce:h-auto motion-reduce:gap-6 motion-reduce:py-12"
        >
          <div data-language-scene-halo aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_49%,#512a548a,transparent_51%),radial-gradient(ellipse_at_90%_100%,#3620546e,transparent_46%)]" />
          <div data-language-field aria-hidden="true" className={`${pageWidth} pointer-events-none absolute inset-y-0 [perspective:1000px] motion-reduce:hidden`}>
            {languages.map(({ name, glyph, lang }, index) => {
              const { x, y } = positions[index % positions.length];
              const firstWave = index < positions.length;
              const warm = index % 3 !== 1;
              return (
                <div
                  key={name}
                  className="absolute -translate-1/2"
                  style={{ left: `${x * 100}%`, top: `${y * 100}%` }}
                >
                  <div
                    data-language-flight={name}
                    className={`flex w-[clamp(5rem,26vw,14rem)] flex-col items-center text-center ${firstWave ? "" : "opacity-0"}`}
                  >
                    <span
                      lang={lang}
                      className={`block bg-clip-text px-1 pb-2 text-[clamp(2.65rem,min(11.5vw,14svh),9rem)] leading-[1.13] font-semibold text-transparent [font-family:var(--font-jakarta),Noto_Sans,Arial_Unicode_MS,Nirmala_UI,sans-serif] [@media(max-height:480px)]:pb-0 [@media(max-height:480px)]:text-[clamp(1.55rem,9svh,2.75rem)] ${warm ? "bg-linear-to-br from-[#fff4c4] via-[#ffd273] to-[#b76721] [filter:drop-shadow(0_3px_0_#925119)_drop-shadow(0_12px_23px_#0b050de0)]" : "bg-linear-to-br from-[#faf0ff] via-[#d7b5ec] to-[#9c68bb] [filter:drop-shadow(0_3px_0_#6d4687)_drop-shadow(0_12px_23px_#0b050de0)]"}`}
                    >
                      {glyph}
                    </span>
                    <span className="mt-1 max-w-full font-medium text-[clamp(0.68rem,1.45vw,1.08rem)] leading-[1.15] text-[#f6e6f5] [text-shadow:0_2px_12px_#140c21] [@media(max-height:480px)]:mt-0 [@media(max-height:480px)]:text-[0.65rem]">
                      {name}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={`${pageWidth} relative z-10 text-center mix-blend-difference motion-reduce:mix-blend-normal`}>
            <h2
              id="languages-heading"
              aria-label="Languages Offered"
              className="flex flex-col items-center justify-center font-display text-[clamp(2.9rem,min(12vw,14svh),10.5rem)] leading-[0.88] tracking-[-0.045em] sm:flex-row sm:gap-[0.13em] [@media(max-height:480px)]:text-[clamp(1.8rem,11vh,4rem)]"
            >
              <span aria-hidden="true" className="block overflow-hidden px-[0.055em] pt-[0.09em] pb-[0.24em]">
                <span data-language-scene-title className="block origin-bottom-left">Languages</span>
              </span>
              <span aria-hidden="true" className="-mt-[0.14em] block overflow-hidden px-[0.055em] pt-[0.09em] pb-[0.24em] sm:mt-0">
                <em data-language-scene-title className="block origin-bottom-left text-nav-gold">Offered</em>
              </span>
            </h2>
          </div>
          <ul aria-label="Languages and variants" className={`${pageWidth} sr-only motion-reduce:not-sr-only motion-reduce:grid motion-reduce:grid-cols-2 motion-reduce:gap-x-4 motion-reduce:gap-y-3 motion-reduce:text-center motion-reduce:text-sm motion-reduce:text-nav-muted sm:motion-reduce:grid-cols-3 lg:motion-reduce:grid-cols-4`}>
            {languages.map(({ name }) => <li key={name}>{name}</li>)}
          </ul>
        </div>
      </div>
    </section>
  );
}
