"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { useSiteRevealStarted } from "./site-entry";
import { coursesId, enterpriseId, pageWidth } from "./site-content";

function HeroFilm({ onPointerMove, onPointerLeave }: {
  onPointerMove: (event: PointerEvent<HTMLDivElement>) => void;
  onPointerLeave: () => void;
}) {
  const revealStarted = useSiteRevealStarted();
  const scene = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const preference = useRef<"auto" | "play" | "pause">("auto");
  const [playing, setPlaying] = useState(false);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const player = video.current;
    const frame = scene.current;
    if (!frame || !player || !revealStarted) return;

    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let visible = false;

    function syncPlayback() {
      if (!player) return;

      const shouldPlay = visible
        && !document.hidden
        && preference.current !== "pause"
        && (!motion.matches || preference.current === "play");

      if (shouldPlay) void player.play().catch(() => {});
      else player.pause();
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      syncPlayback();
    }, { threshold: 0.15 });

    observer.observe(frame);
    motion.addEventListener("change", syncPlayback);
    document.addEventListener("visibilitychange", syncPlayback);

    return () => {
      observer.disconnect();
      motion.removeEventListener("change", syncPlayback);
      document.removeEventListener("visibilitychange", syncPlayback);
      player.pause();
    };
  }, [revealStarted]);

  function togglePlayback() {
    const player = video.current;
    if (!player) return;

    if (player.paused) {
      preference.current = "play";
      void player.play().catch(() => setPlaying(false));
    } else {
      preference.current = "pause";
      player.pause();
    }
  }

  return (
    <div ref={scene} className="relative aspect-4/3 sm:aspect-[1.55] lg:aspect-auto lg:h-full">
      <div
        data-entry-motion
        onPointerMove={onPointerMove}
        onPointerLeave={onPointerLeave}
        className="group/film absolute inset-0 overflow-hidden mix-blend-lighten motion-safe:animate-entry-film"
      >
        <div data-film-spotlight aria-hidden="true" className="pointer-events-none absolute top-1/2 left-1/2 hidden size-[30rem] -translate-1/2 rounded-full bg-[radial-gradient(circle,#9762d04c,transparent_65%)] opacity-0 motion-safe:transition-opacity motion-safe:duration-500 sm:motion-safe:block sm:motion-safe:group-hover/film:opacity-100" />
        <div data-film-depth className="absolute inset-0 [container-type:size]">
          <div data-film-picture className="absolute inset-0 m-auto aspect-4/3 w-[min(100cqw,calc(100cqh*4/3))] mask-[linear-gradient(90deg,transparent,black_15%,black_85%,transparent)]">
            <video
              id="sol-hero-film"
              ref={video}
              src="/videos/sol-language-film.mp4"
              poster="/images/sol-language-film-poster.jpg"
              width={1152}
              height={864}
              muted
              loop
              playsInline
              preload="metadata"
              aria-hidden="true"
              onPlaying={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onError={() => setFailed(true)}
              className="size-full object-contain contrast-[1.08] mask-[linear-gradient(0deg,transparent,black_15%,black_86%,transparent)]"
            />
          </div>
        </div>
      </div>

      {!failed && (
        <button
          data-entry-motion
          type="button"
          aria-label={playing ? "Pause hero video" : "Play hero video"}
          aria-controls="sol-hero-film"
          onClick={togglePlayback}
          className="absolute right-0 bottom-0 z-10 grid size-11 cursor-pointer place-items-center rounded-full border border-white/15 bg-[#160d20]/50 text-[#f1deef] transition-colors hover:border-gold/40 hover:bg-[#24152e] hover:text-gold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-gold motion-safe:animate-entry-detail lg:right-[6%] lg:bottom-3"
        >
          {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
        </button>
      )}
    </div>
  );
}

export function Hero() {
  const root = useRef<HTMLElement>(null);
  const orbit = useRef<((x: number, y: number) => void) | null>(null);

  useEffect(() => {
    const section = root.current;
    if (!section) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(section);

    motion.add("(min-width: 1024px) and (prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: "bottom top",
          scrub: 0.9,
        },
      })
        .to("[data-hero-orbit]", { yPercent: -14, rotate: -18 }, 0)
        .to("[data-film-depth]", { yPercent: -8, scale: 1.045 }, 0);
    });

    motion.add("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)", () => {
      const picture = section.querySelector("[data-film-picture]");
      const spotlight = section.querySelector("[data-film-spotlight]");
      if (!picture || !spotlight) return;

      const xTo = gsap.quickTo(picture, "x", { duration: 0.85, ease: "power3.out" });
      const yTo = gsap.quickTo(picture, "y", { duration: 0.85, ease: "power3.out" });
      const lightX = gsap.quickTo(spotlight, "x", { duration: 0.95, ease: "power3.out" });
      const lightY = gsap.quickTo(spotlight, "y", { duration: 0.95, ease: "power3.out" });
      orbit.current = (x, y) => {
        xTo(x * 17);
        yTo(y * 11);
        lightX(x * 560);
        lightY(y * 290);
      };

      return () => {
        orbit.current = null;
      };
    });

    return () => motion.revert();
  }, []);

  function movePicture(event: PointerEvent<HTMLDivElement>) {
    if (!orbit.current || event.pointerType !== "mouse") return;

    const { left, top, width, height } = event.currentTarget.getBoundingClientRect();
    orbit.current(
      (event.clientX - left) / width - 0.5,
      (event.clientY - top) / height - 0.5,
    );
  }

  return (
    <section
      ref={root}
      aria-labelledby="home-heading"
      className="relative isolate overflow-hidden bg-[#160c22] text-paper"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_69%_40%,#5a3265b3,transparent_50%),radial-gradient(ellipse_at_18%_100%,#46213d9c,transparent_52%),radial-gradient(ellipse_at_98%_92%,#124b3f69,transparent_48%),linear-gradient(135deg,#1e102b,#130a1e_58%,#1c1129)]" />
      <div className={`${pageWidth} relative grid min-h-svh grid-cols-1 pt-[5.4rem] pb-7 sm:pt-[6.85rem] sm:pb-9 lg:min-h-[max(40rem,100svh)] lg:pt-0 lg:pb-0 lg:[--hero-language-size:clamp(5.75rem,min(12.25vw,21.75svh),12.5rem)]`}>
        <div
          data-hero-orbit
          data-entry-motion
          aria-hidden="true"
          className="pointer-events-none absolute -z-10 top-[9%] left-[3%] aspect-square w-[94%] rounded-full border border-[#e6aff438] mask-[linear-gradient(135deg,black,transparent_40%,transparent_53%,black)] motion-safe:animate-entry-orbit lg:top-[-10%] lg:left-[20%] lg:w-[82%]"
        >
          <span className="absolute inset-[8%] rounded-full border border-[#e1b1ee48]" />
          <span className="absolute inset-[17%] rounded-full border border-[#f8b00036]" />
          <span data-entry-motion className="absolute inset-[8%] rounded-full bg-[conic-gradient(from_95deg,transparent_42deg,#ffc86ed9_86deg,transparent_122deg,transparent_260deg,#cd94fcaa_305deg,transparent_319deg)] mask-[radial-gradient(circle_closest-side,transparent_98.9%,black_99%,black_99.6%,transparent_100%)] motion-safe:animate-entry-trace" />
        </div>

        <h1
          id="home-heading"
          className="pointer-events-none relative z-10 col-start-1 row-span-3 row-start-1 grid grid-rows-subgrid font-display text-[clamp(4.1rem,16.2vw,8.25rem)] leading-[0.79] tracking-[-0.045em] lg:absolute lg:inset-0 lg:block lg:text-[clamp(6.2rem,13.6vw,13.25rem)]"
        >
          <span className="row-start-1 block justify-self-start overflow-hidden pr-[0.08em] pb-[0.17em] lg:absolute lg:top-[16%] lg:left-0">
            <span data-entry-motion className="block text-[#fff7e8] [--entry-title-x:-18px] motion-safe:animate-entry-title">Skool of</span>
          </span>
          {" "}
          <em className="row-start-3 block justify-self-end overflow-hidden pr-[0.07em] text-[0.94em] lg:absolute lg:right-0 lg:bottom-5 lg:text-(length:--hero-language-size)">
            <span data-entry-motion className="block bg-linear-to-r from-[#fff0c4] via-[#ffdc95] to-[#f4b54f] bg-clip-text pb-[0.20em] text-transparent [--entry-stagger:140ms] [--entry-title-x:25px] motion-safe:animate-entry-title">Languages</span>
          </em>
        </h1>

        <div
          className="relative col-start-1 row-start-2 -mt-1 mb-1 w-full min-w-0 sm:mx-auto sm:w-[min(100%,47rem)] lg:absolute lg:top-[11%] lg:right-0 lg:bottom-[calc(1.25rem+var(--hero-language-size))] lg:mt-0 lg:mb-0 lg:w-[72%] lg:max-w-none"
        >
          <HeroFilm onPointerMove={movePicture} onPointerLeave={() => orbit.current?.(0, 0)} />
        </div>

        <div className="relative z-20 col-start-1 row-start-4 mt-2.5 sm:mt-4 lg:absolute lg:bottom-[8%] lg:left-0 lg:mt-0 lg:w-[31%]">
          <p data-entry-motion className="mb-3 flex items-center gap-2.5 text-[0.61rem] font-extrabold tracking-[0.16em] text-[#ffcf7c] uppercase motion-safe:animate-entry-detail sm:text-[0.67rem]">
            <span aria-hidden="true" className="h-px w-6 bg-gold/75 sm:w-8" /> Hyderabad, India
          </p>
          <p data-entry-motion className="max-w-[23rem] text-sm leading-[1.7] font-medium text-[#f0e1f0] [--entry-stagger:100ms] motion-safe:animate-entry-detail sm:text-base lg:max-w-[21rem] lg:text-[1.06rem] lg:leading-7">
            Foreign language training and multilingual BPO for learners, institutions and global teams.
          </p>
          <div data-entry-motion className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1.5 [--entry-stagger:170ms] motion-safe:animate-entry-detail sm:mt-5 lg:gap-x-5">
            <a href={`#${coursesId}`} className="group inline-flex min-h-11 items-center gap-3 rounded-sm bg-[#ffdc9a] px-3.5 text-[0.73rem] font-extrabold whitespace-nowrap text-ink transition-colors hover:bg-paper sm:min-h-12 sm:px-4 sm:text-[0.8rem]">
              Explore languages
              <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5" />
            </a>
            <a href={`#${enterpriseId}`} className="group inline-flex min-h-11 items-center gap-2 text-[0.73rem] font-bold whitespace-nowrap text-[#fff1d8] transition-colors hover:text-[#ffcf7c] sm:text-[0.8rem]">
              Explore BPO
              <ArrowRight size={15} aria-hidden="true" className="motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
