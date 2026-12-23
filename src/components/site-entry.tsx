"use client";

import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";

const EntryContext = createContext(true);
type EntryPhase = "covered" | "revealing" | "complete" | "skipped";

export function useSiteRevealStarted() {
  return useContext(EntryContext);
}

export function SiteEntry({ children }: { children: ReactNode }) {
  const curtain = useRef<HTMLDivElement>(null);
  const [phase, setPhase] = useState<EntryPhase>("covered");
  const finished = phase === "complete" || phase === "skipped";

  useEffect(() => {
    if (finished) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const skip = () => setPhase("skipped");
    const onMotionChange = () => {
      if (reducedMotion.matches) skip();
    };
    const skipOnKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" || event.key === "Tab") skip();
    };

    const frame = window.requestAnimationFrame(() => {
      const fragment = window.location.hash.slice(1);
      const destination = fragment && fragment !== "top" ? document.getElementById(fragment) : null;
      if (destination) {
        skip();
        destination.scrollIntoView({ behavior: "instant" });
        return;
      }
      if (reducedMotion.matches) {
        skip();
        return;
      }

      // The CSS animation may already be lifting the curtain when hydration finishes.
      const progress = curtain.current?.getAnimations()[0]?.effect?.getComputedTiming().progress;
      if (progress === 1) setPhase("complete");
      else if (progress) setPhase("revealing");
    });
    const fallback = window.setTimeout(() => setPhase("complete"), 1850);
    reducedMotion.addEventListener("change", onMotionChange);
    window.addEventListener("keydown", skipOnKey);

    return () => {
      window.cancelAnimationFrame(frame);
      window.clearTimeout(fallback);
      reducedMotion.removeEventListener("change", onMotionChange);
      window.removeEventListener("keydown", skipOnKey);
    };
  }, [finished]);

  return (
    <EntryContext.Provider value={phase !== "covered"}>
      <div data-entry-phase={phase} className="contents [&[data-entry-phase=skipped]_[data-entry-motion]]:animate-none!">
        {!finished && (
          <div
            ref={curtain}
            data-site-entry
            aria-hidden="true"
            onAnimationStart={(event) => {
              if (event.target === event.currentTarget) setPhase("revealing");
            }}
            onAnimationEnd={(event) => {
              if (event.target === event.currentTarget) setPhase("complete");
            }}
            className="fixed inset-0 z-50 grid touch-none place-items-center overflow-hidden overscroll-none bg-[#180b26] motion-safe:animate-entry-curtain motion-reduce:hidden"
          >
            <div className="relative isolate grid aspect-square w-[min(80vw,27rem)] place-items-center">
              <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle,#6c3058a8,transparent_66%)] motion-safe:animate-entry-halo" />
              <div className="absolute inset-3 rounded-full border border-[#ffc86d57] motion-safe:animate-entry-halo">
                <span className="absolute inset-[9%] rounded-full border border-[#c780d45f]" />
                <span className="absolute top-[9%] right-[19%] size-2 rounded-full bg-[#ffd17f] shadow-[0_0_22px_#ffd17f]" />
                <span className="absolute bottom-[13%] left-[13%] size-1.5 rounded-full bg-[#76b78a] shadow-[0_0_18px_#76b78a]" />
              </div>
              <div className="absolute flex items-center gap-[0.13em] font-display text-[clamp(3.1rem,13vw,6.8rem)] leading-none text-[#ffd38a] motion-safe:animate-entry-glyphs">
                <span lang="en">A</span>
                <span lang="ja" className="text-[0.77em] text-[#f6e3fa]">あ</span>
                <span lang="hi" className="text-[0.87em] text-[#a1e3b8]">अ</span>
              </div>
              <Image
                src="/logo.png"
                alt=""
                width={184}
                height={160}
                fetchPriority="high"
                sizes="(min-width: 640px) 184px, 144px"
                className="relative h-auto w-36 drop-shadow-[0_0_30px_#f8b00030] motion-safe:animate-entry-logo sm:w-[184px]"
              />
            </div>
          </div>
        )}
        {children}
      </div>
    </EntryContext.Provider>
  );
}
