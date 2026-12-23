"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  Copy,
  Star,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useId, useRef, useState, type FormEvent } from "react";
import { contact, contactId, pageWidth } from "./site-content";

const AUTO_ADVANCE_MS = 4800;

const spotlightVoices = [
  {
    id: "srikanth",
    initials: "SK",
    quote: "Encouraged and motivated me to achieve a job, and I was placed in a good company.",
    author: "Srikanth K.",
    role: "Placed learner · Google review",
    tag: "Learning with SOL",
    image: "/images/language-object-notebook.webp",
    surface: "from-[#efe1d3] via-[#f6ede3] to-[#ead8c9]",
    halo: "bg-[radial-gradient(circle_at_72%_28%,#d89a6445,transparent_62%)]",
  },
  {
    id: "va",
    initials: "VA",
    quote: "Great experience working with SOL! Professional, supportive, and easy to collaborate with.",
    author: "V. A.",
    role: "BPO delivery · Google review",
    tag: "Working with SOL",
    image: "/images/language-object-headphones.webp",
    surface: "from-[#eae0f1] via-[#f4eef8] to-[#dfd1ea]",
    halo: "bg-[radial-gradient(circle_at_72%_28%,#9c6bb842,transparent_62%)]",
  },
  {
    id: "kalyani",
    initials: "KK",
    quote: "I could improve my pronunciation under SOL and got strong basic subject knowledge of Spanish.",
    author: "Kalyani K.",
    role: "Spanish learner",
    tag: "Learning with SOL",
    image: "/images/language-object-letter.webp",
    surface: "from-[#f2e4c7] via-[#f8efe0] to-[#ead4a8]",
    halo: "bg-[radial-gradient(circle_at_72%_28%,#dc9c3645,transparent_62%)]",
  },
  {
    id: "farheena",
    initials: "FI",
    quote: "Their team was professional, supportive, and efficient throughout the entire process.",
    author: "Farheena I.",
    role: "BPO delivery · Google review",
    tag: "Working with SOL",
    image: "/images/language-object-tiles.webp",
    surface: "from-[#ede0da] via-[#f6eee9] to-[#e4cec4]",
    halo: "bg-[radial-gradient(circle_at_72%_28%,#b9766540,transparent_62%)]",
  },
] as const;

const inquiryTopics = [
  {
    code: "01",
    label: "Language Courses",
    placeholder: "Preferred language, level (e.g. A1–B2), and online, hybrid or classroom format...",
  },
  {
    code: "02",
    label: "B2B Enterprise",
    placeholder: "Target languages, service (RLHF, MTPE, localization, voice), and timeline...",
  },
  {
    code: "03",
    label: "Institutional MOU",
    placeholder: "Institution or company name, cohort size, and academic or training schedule...",
  },
  {
    code: "04",
    label: "General Inquiry",
    placeholder: "Share your questions, target languages, or goals for our team...",
  },
] as const;

type InquiryTopic = (typeof inquiryTopics)[number]["label"];
type FieldName = "name" | "email" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;

export function ContactSection() {
  const section = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const hoveredRef = useRef(false);
  const focusedRef = useRef(false);
  const elapsedRef = useRef(0);
  const prevVoiceRef = useRef<number | null>(null);
  const orbitAngleRef = useRef(0);

  const formHeadingId = useId();
  const scopeHintId = useId();
  const nameErrorId = useId();
  const emailErrorId = useId();
  const messageErrorId = useId();

  const [voice, setVoice] = useState<{ index: number; dir: 1 | -1 }>({ index: 0, dir: 1 });
  const voiceIndex = voice.index;
  const [isPaused, setIsPaused] = useState(false);
  const [topic, setTopic] = useState<InquiryTopic>("Language Courses");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [scope, setScope] = useState("");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [draftUrl, setDraftUrl] = useState<string | null>(null);
  const [statusMessage, setStatusMessage] = useState("");

  const activeVoice = spotlightVoices[voiceIndex];
  const activeTopic = inquiryTopics.find((item) => item.label === topic) ?? inquiryTopics[0];

  useEffect(() => {
    const root = section.current;
    if (!root) return;

    gsap.registerPlugin(ScrollTrigger);
    const motion = gsap.matchMedia(root);

    motion.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: {
          trigger: "[data-contact-heading]",
          start: "top 95%",
          end: "top 54%",
          scrub: 0.4,
        },
      })
        .fromTo("[data-contact-title]", { yPercent: 108, rotation: 5.5 }, {
          yPercent: 0, rotation: 0, stagger: 0.24,
        }, 0)
        .fromTo("[data-contact-intro]", { opacity: 0.28, y: 24 }, { opacity: 1, y: 0 }, 0.22)
        .fromTo("[data-contact-rule]", { scaleX: 0 }, { scaleX: 1 }, 0.12);

      gsap.timeline({
        defaults: { duration: 1, ease: "none" },
        scrollTrigger: {
          trigger: "[data-contact-stage]",
          start: "top 96%",
          end: "top 60%",
          scrub: 0.38,
        },
      })
        .fromTo("[data-contact-art]", {
          clipPath: "inset(8% 7% 34% 7% round 1.5rem)",
        }, {
          clipPath: "inset(0% 0% 0% 0% round 0.375rem)",
        }, 0)
        .fromTo("[data-contact-photo]", { scale: 1.22, yPercent: 8 }, {
          scale: 1, yPercent: 0,
        }, 0)
        .fromTo("[data-contact-quote-body]", { opacity: 0.22, y: 22 }, {
          opacity: 1, y: 0,
        }, 0.14);

      gsap.fromTo("[data-contact-orbit]", { rotate: -18, scale: 0.92 }, {
        rotate: 18,
        scale: 1.04,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-contact-stage]",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.7,
        },
      });

      gsap.fromTo("[data-contact-pan]", { yPercent: 7 }, {
        yPercent: -7,
        ease: "none",
        scrollTrigger: {
          trigger: "[data-contact-stage]",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.6,
        },
      });

      root.querySelectorAll<HTMLElement>("[data-contact-item]").forEach((item) => {
        gsap.fromTo(item, { opacity: 0.18, y: 24 }, {
          opacity: 1,
          y: 0,
          ease: "none",
          scrollTrigger: {
            trigger: item,
            start: "top 98%",
            end: "top 82%",
            scrub: 0.3,
          },
        });
      });
    });

    return () => motion.revert();
  }, []);

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frameId = 0;
    let lastTime = performance.now();

    function tick(now: number) {
      const delta = now - lastTime;
      lastTime = now;

      if (!isPaused && !document.hidden && !motion.matches) {
        elapsedRef.current += delta;
        if (elapsedRef.current >= AUTO_ADVANCE_MS) {
          elapsedRef.current = 0;
          setVoice((prev) => ({
            index: (prev.index + 1) % spotlightVoices.length,
            dir: 1,
          }));
        }
        if (progressBarRef.current) {
          progressBarRef.current.style.transform = `scaleX(${Math.min(1, elapsedRef.current / AUTO_ADVANCE_MS)})`;
        }
      }

      frameId = window.requestAnimationFrame(tick);
    }

    frameId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frameId);
  }, [isPaused]);

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const backgrounds = Array.from(stage.querySelectorAll<HTMLElement>("[data-voice-bg]"));
    const figures = Array.from(stage.querySelectorAll<HTMLElement>("[data-voice-figure]"));
    const objects = Array.from(stage.querySelectorAll<HTMLElement>("[data-voice-object]"));
    const orbitInner = stage.querySelector<HTMLElement>("[data-voice-orbit-inner]");
    const tag = stage.querySelector<HTMLElement>("[data-voice-tag]");
    const next = voice.index;
    const dir = voice.dir;
    const prev = prevVoiceRef.current;

    if (prev === null) {
      prevVoiceRef.current = next;
      backgrounds.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0 }));
      figures.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0 }));
      objects.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0 }));
      return;
    }

    if (prev === next) return;
    prevVoiceRef.current = next;

    gsap.killTweensOf([...backgrounds, ...figures, ...objects, orbitInner, tag].filter(Boolean));

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      backgrounds.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0 }));
      figures.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0, clearProps: "transform,clipPath,filter" }));
      objects.forEach((el, i) => gsap.set(el, { opacity: i === next ? 1 : 0, clearProps: "transform" }));
      return;
    }

    backgrounds.forEach((el, i) => {
      if (i !== prev && i !== next) gsap.set(el, { opacity: 0 });
    });
    figures.forEach((el, i) => {
      if (i !== prev && i !== next) gsap.set(el, { opacity: 0, clearProps: "transform,clipPath,filter" });
    });
    objects.forEach((el, i) => {
      if (i !== prev && i !== next) gsap.set(el, { opacity: 0, clearProps: "transform" });
    });

    const prevBg = backgrounds[prev];
    const nextBg = backgrounds[next];
    const prevFig = figures[prev];
    const nextFig = figures[next];
    const prevObj = objects[prev];
    const nextObj = objects[next];
    const nextQuote = nextFig?.querySelector<HTMLElement>("[data-voice-quote]");
    const nextMeta = nextFig?.querySelector<HTMLElement>("[data-voice-meta]");

    const tl = gsap.timeline();

    if (prevBg && nextBg) {
      tl.to(prevBg, { opacity: 0, duration: 0.85, ease: "sine.inOut" }, 0)
        .fromTo(nextBg, { opacity: 0 }, { opacity: 1, duration: 0.85, ease: "sine.inOut" }, 0);
    }

    if (orbitInner) {
      orbitAngleRef.current += 34 * dir;
      tl.to(orbitInner, { rotation: orbitAngleRef.current, duration: 1.05, ease: "expo.out" }, 0);
    }

    if (tag) {
      tl.fromTo(tag, { y: 6 * dir, opacity: 0 }, { y: 0, opacity: 1, duration: 0.45, ease: "power3.out" }, 0.14);
    }

    if (prevFig) {
      tl.to(prevFig, {
        y: -20 * dir,
        opacity: 0,
        filter: "blur(5px)",
        duration: 0.4,
        ease: "power2.in",
        clearProps: "filter",
      }, 0);
    }

    if (nextFig) {
      tl.set(nextFig, { opacity: 1, y: 0, filter: "none" }, 0.16);
      if (nextQuote) {
        tl.fromTo(nextQuote, {
          y: 26 * dir,
          opacity: 0,
          clipPath: dir > 0 ? "inset(0% 0% 100% 0%)" : "inset(100% 0% 0% 0%)",
        }, {
          y: 0,
          opacity: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 0.82,
          ease: "expo.out",
          clearProps: "clipPath,transform",
        }, 0.16);
      }
      if (nextMeta) {
        tl.fromTo(nextMeta, {
          y: 14 * dir,
          opacity: 0,
        }, {
          y: 0,
          opacity: 1,
          duration: 0.62,
          ease: "power3.out",
          clearProps: "transform",
        }, 0.28);
      }
    }

    if (prevObj) {
      tl.to(prevObj, {
        x: -24 * dir,
        y: -18 * dir,
        scale: 0.82,
        rotation: -10 * dir,
        opacity: 0,
        duration: 0.48,
        ease: "power2.inOut",
      }, 0);
    }

    if (nextObj) {
      tl.fromTo(nextObj, {
        x: 28 * dir,
        y: 22 * dir,
        scale: 1.12,
        rotation: 10 * dir,
        opacity: 0,
      }, {
        x: 0,
        y: 0,
        scale: 1,
        rotation: 0,
        opacity: 1,
        duration: 0.92,
        ease: "expo.out",
        clearProps: "transform",
      }, 0.14);
    }

    return () => {
      tl.kill();
    };
  }, [voice]);

  function selectVoice(nextIndex: number) {
    if (nextIndex === voice.index) return;
    elapsedRef.current = 0;
    if (progressBarRef.current) progressBarRef.current.style.transform = "scaleX(0)";
    setVoice((prev) => ({
      index: nextIndex,
      dir: nextIndex > prev.index ? 1 : -1,
    }));
  }

  function stepVoice(direction: -1 | 1) {
    elapsedRef.current = 0;
    if (progressBarRef.current) progressBarRef.current.style.transform = "scaleX(0)";
    setVoice((prev) => ({
      index: (prev.index + direction + spotlightVoices.length) % spotlightVoices.length,
      dir: direction,
    }));
  }

  function syncPaused() {
    setIsPaused(hoveredRef.current || focusedRef.current);
  }

  function validateField(field: FieldName, value: string, input?: HTMLInputElement | HTMLTextAreaElement | null): string | undefined {
    const trimmed = value.trim();
    if (field === "name" && !trimmed) return "Please enter your name.";
    if (field === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (input && input.validity.typeMismatch) {
        return "Enter an email address in the format you@example.com.";
      }
    }
    if (field === "message") {
      if (!trimmed) return "Please add a short note about what you need.";
      if (trimmed.length < 10) return "Please enter at least 10 characters so our team has enough context.";
    }
    return undefined;
  }

  function handleBlur(field: FieldName, value: string, input: HTMLInputElement | HTMLTextAreaElement | null) {
    if (!value.trim() && !errors[field]) return;
    const error = validateField(field, value, input);
    setErrors((prev) => ({ ...prev, [field]: error }));
  }

  function handleInputChange(field: FieldName, value: string, input: HTMLInputElement | HTMLTextAreaElement | null) {
    if (field === "name") setName(value);
    if (field === "email") setEmail(value);
    if (field === "message") setMessage(value);

    if (errors[field]) {
      const nextError = validateField(field, value, input);
      setErrors((prev) => ({ ...prev, [field]: nextError }));
    }
  }

  function buildInquirySummary() {
    return [
      `Topic: ${topic}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      scope.trim() ? `Scope / Language: ${scope.trim()}` : null,
      "",
      message.trim(),
    ]
      .filter((line): line is string => line !== null)
      .join("\n");
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const nextErrors: FieldErrors = {
      name: validateField("name", name, nameRef.current),
      email: validateField("email", email, emailRef.current),
      message: validateField("message", message, messageRef.current),
    };

    setErrors(nextErrors);

    if (nextErrors.name) {
      nameRef.current?.focus();
      return;
    }
    if (nextErrors.email) {
      emailRef.current?.focus();
      return;
    }
    if (nextErrors.message) {
      messageRef.current?.focus();
      return;
    }

    const subject = `${topic} — ${name.trim()}`;
    const body = buildInquirySummary();
    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    setDraftUrl(mailto);
    setStatusMessage("Inquiry draft prepared. Opening your email app, or copy the message below.");
    window.location.assign(mailto);
  }

  async function copySummary() {
    try {
      await navigator.clipboard.writeText(buildInquirySummary());
      setCopiedSummary(true);
      setStatusMessage("Inquiry details copied to clipboard.");
      window.setTimeout(() => setCopiedSummary(false), 2200);
    } catch {
      setStatusMessage("Clipboard access was unavailable; please open the email draft link.");
    }
  }

  const editorialField = "min-h-12 w-full border-b border-[#452c42]/28 bg-transparent px-0 py-2.5 text-base text-[#27172d] transition-[border-color,box-shadow] placeholder:text-[#614e61]/55 hover:border-[#71496a]/65 focus:outline-none focus-visible:border-[#583555] focus-visible:shadow-[0_1.5px_0_0_#583555]";
  const editorialFieldError = "border-[#b42318] shadow-[0_1px_0_0_#b42318] focus-visible:border-[#b42318] focus-visible:shadow-[0_1.5px_0_0_#b42318]";

  return (
    <section
      ref={section}
      id={contactId}
      aria-labelledby="contact-heading"
      tabIndex={-1}
      className="group/contact relative isolate scroll-mt-24 overflow-hidden bg-[#fbf4e9] text-[#27172d] outline-none"
    >
      <div className={`${pageWidth} border-t border-[#452c42]/16 pt-12 pb-16 sm:pt-18 sm:pb-22 lg:pt-24 lg:pb-28`}>
        <div data-contact-heading className="relative grid gap-5 pb-7 sm:gap-8 sm:pb-9 lg:grid-cols-[1.15fr_0.45fr] lg:items-end">
          <div>
            <p className="mb-4 flex items-center gap-2.5 text-[0.65rem] font-extrabold tracking-[0.17em] text-[#77536f] uppercase sm:text-[0.7rem]">
              <span aria-hidden="true" className="h-px w-6 bg-[#b37d35] sm:w-8" /> Trusted Voices · Start Here
            </p>
            <h2
              id="contact-heading"
              aria-label="Let’s work together."
              className="flex flex-wrap items-baseline gap-x-[0.14em] font-display text-[clamp(3.6rem,9.5vw,8.8rem)] leading-[0.83] tracking-[-0.045em]"
            >
              <span aria-hidden="true" className="block overflow-hidden px-[0.025em] pt-[0.08em] pb-[0.2em]">
                <span data-contact-title className="block origin-bottom-left group-target/contact:transform-none!">Let’s work</span>
              </span>
              <span aria-hidden="true" className="block overflow-hidden px-[0.04em] pt-[0.08em] pb-[0.2em]">
                <em data-contact-title className="block origin-bottom-left text-[#71496a] group-target/contact:transform-none!">together.</em>
              </span>
            </h2>
          </div>
          <p data-contact-intro className="max-w-[24rem] pb-1 text-sm leading-6 text-[#614e61] group-target/contact:transform-none! group-target/contact:opacity-100! sm:text-base sm:leading-7 lg:justify-self-end">
            Backed by learners placed in global roles and enterprise partners—send a brief to get started.
          </p>
          <span aria-hidden="true" className="absolute inset-x-0 bottom-0 h-px bg-[#452c42]/12">
            <span data-contact-rule className="block h-full origin-left bg-[#71496a]/55" />
          </span>
        </div>

        <div className="mt-10 grid items-stretch gap-10 sm:mt-12 lg:grid-cols-[0.94fr_1.06fr] lg:gap-12 xl:gap-16">
          <div
            ref={stageRef}
            data-contact-stage
            onPointerEnter={(event) => {
              if (event.pointerType === "touch") return;
              hoveredRef.current = true;
              syncPaused();
            }}
            onPointerLeave={(event) => {
              if (event.pointerType === "touch") return;
              hoveredRef.current = false;
              syncPaused();
            }}
            onFocusCapture={() => {
              focusedRef.current = true;
              syncPaused();
            }}
            onBlurCapture={(event) => {
              if (event.relatedTarget instanceof Node && stageRef.current?.contains(event.relatedTarget)) return;
              focusedRef.current = false;
              syncPaused();
            }}
            className="flex min-w-0 flex-col justify-between"
          >
            <div
              data-contact-art
              className="relative isolate overflow-hidden rounded-md bg-[#efe1d3] group-target/contact:[clip-path:none]!"
            >
              {spotlightVoices.map((item, index) => (
                <div
                  key={item.id}
                  data-voice-bg
                  aria-hidden="true"
                  className={`pointer-events-none absolute inset-0 bg-linear-to-br ${item.surface} ${index === 0 ? "opacity-100" : "opacity-0"}`}
                >
                  <div className={`absolute inset-0 ${item.halo}`} />
                </div>
              ))}

              <div
                data-contact-orbit
                aria-hidden="true"
                className="pointer-events-none absolute -top-14 -right-14 size-72 sm:size-88"
              >
                <div
                  data-voice-orbit-inner
                  className="relative size-full rounded-full border border-[#71496a]/18"
                >
                  <span className="absolute inset-7 rounded-full border border-[#b37d35]/28" />
                  <span className="absolute inset-16 rounded-full border border-dashed border-[#71496a]/20" />
                </div>
              </div>

              <div className="relative z-10 flex items-center justify-between gap-3 px-5 pt-5 sm:px-7 sm:pt-6">
                <div
                  data-voice-tag
                  className="inline-flex items-center gap-2 rounded-full bg-[#fbf4e9]/88 px-3 py-1.5 text-[0.65rem] font-extrabold tracking-[0.12em] text-[#27172d] uppercase backdrop-blur-xs"
                >
                  <Star size={11} className="fill-[#b37d35] text-[#b37d35]" aria-hidden="true" />
                  <span>{activeVoice.tag}</span>
                </div>
                <div className="flex items-center gap-2.5 text-xs font-extrabold tracking-[0.14em] text-[#583555] tabular-nums">
                  {isPaused && (
                    <span className="rounded-full bg-[#27172d]/10 px-2 py-0.5 text-[0.6rem] tracking-[0.12em] text-[#3b2540] uppercase">
                      Paused
                    </span>
                  )}
                  <span>
                    {String(voiceIndex + 1).padStart(2, "0")} / {String(spotlightVoices.length).padStart(2, "0")}
                  </span>
                </div>
              </div>

              <div className="relative grid min-h-[15.5rem] items-end px-5 pt-4 pb-7 sm:min-h-[17.5rem] sm:grid-cols-[1.15fr_0.85fr] sm:items-center sm:px-7 sm:pb-8">
                <div data-contact-quote-body className="relative z-10 order-2 mt-4 group-target/contact:transform-none! group-target/contact:opacity-100! sm:order-1 sm:mt-0">
                  <span aria-hidden="true" className="block font-display text-6xl leading-[0.6] text-[#71496a]/30 select-none">
                    “
                  </span>
                  <div className="mt-3 grid">
                    {spotlightVoices.map((item, index) => {
                      const active = index === voiceIndex;
                      return (
                        <figure
                          key={item.id}
                          data-voice-figure
                          aria-hidden={!active}
                          className={`col-start-1 row-start-1 ${active ? "pointer-events-auto" : "pointer-events-none"} ${index === 0 ? "opacity-100" : "opacity-0"}`}
                        >
                          <blockquote data-voice-quote className="font-display text-[clamp(1.55rem,2.45vw,2.2rem)] leading-[1.14] tracking-[-0.02em] text-[#27172d]">
                            {item.quote}
                          </blockquote>
                          <figcaption data-voice-meta className="mt-4 flex flex-col">
                            <span className="text-sm font-extrabold text-[#27172d]">{item.author}</span>
                            <span className="text-xs font-medium text-[#614e61]">{item.role}</span>
                          </figcaption>
                        </figure>
                      );
                    })}
                  </div>
                </div>

                <div className="relative order-1 mx-auto aspect-square w-36 shrink-0 sm:order-2 sm:w-48 lg:w-52">
                  <div data-contact-photo className="absolute inset-0">
                    <div data-contact-pan className="absolute inset-0">
                      {spotlightVoices.map((item, index) => (
                        <div
                          key={item.id}
                          data-voice-object
                          aria-hidden="true"
                          className={`pointer-events-none absolute inset-0 ${index === 0 ? "opacity-100" : "opacity-0"}`}
                        >
                          <Image
                            src={item.image}
                            alt=""
                            fill
                            sizes="(min-width: 1024px) 208px, 192px"
                            className="object-contain drop-shadow-[0_24px_30px_#27172d33]"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div aria-hidden="true" className="relative z-10 h-0.5 w-full bg-[#452c42]/12">
                <div
                  ref={progressBarRef}
                  className="h-full origin-left bg-[#583555] motion-reduce:hidden"
                  style={{ transform: "scaleX(0)" }}
                />
              </div>
            </div>

            <div data-contact-item className="mt-5 flex flex-wrap items-center justify-between gap-4 border-b border-[#452c42]/16 pb-5 group-target/contact:transform-none! group-target/contact:opacity-100!">
              <div role="group" aria-label="Select testimonial" className="flex items-center gap-2">
                {spotlightVoices.map((voice, index) => {
                  const selected = index === voiceIndex;
                  return (
                    <button
                      key={voice.id}
                      type="button"
                      aria-label={`Show testimonial from ${voice.author}`}
                      aria-pressed={selected}
                      onClick={() => selectVoice(index)}
                      className={`grid size-10 cursor-pointer place-items-center rounded-full border text-[0.72rem] font-extrabold tracking-[0.04em] transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#583555] ${selected ? "border-[#27172d] bg-[#27172d] text-[#ffdc9a] shadow-sm" : "border-[#452c42]/20 bg-transparent text-[#4d3b4d] hover:border-[#71496a] hover:text-[#27172d]"}`}
                    >
                      {voice.initials}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-4">
                <p className="hidden text-xs font-bold tracking-[0.06em] text-[#614e61] uppercase sm:block">
                  ~10,000 trained · 98% accuracy
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    aria-label="Previous testimonial"
                    onClick={() => stepVoice(-1)}
                    className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#452c42]/22 text-[#27172d] transition-colors hover:border-[#27172d] hover:bg-[#27172d] hover:text-[#fbf4e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#583555]"
                  >
                    <ArrowLeft size={15} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next testimonial"
                    onClick={() => stepVoice(1)}
                    className="grid size-10 cursor-pointer place-items-center rounded-full border border-[#452c42]/22 text-[#27172d] transition-colors hover:border-[#27172d] hover:bg-[#27172d] hover:text-[#fbf4e9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#583555]"
                  >
                    <ArrowRight size={15} aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>

          <div className="flex min-w-0 flex-col justify-between">
            <h3 id={formHeadingId} className="sr-only">Inquiry form</h3>
            <form aria-labelledby={formHeadingId} onSubmit={handleSubmit} noValidate className="flex h-full flex-col justify-between space-y-6">
              <div className="space-y-6">
                <fieldset data-contact-item className="group-target/contact:transform-none! group-target/contact:opacity-100!">
                  <legend className="mb-3 text-[0.68rem] font-extrabold tracking-[0.14em] text-[#583555] uppercase">
                    01 — Focus area
                  </legend>
                  <div className="grid grid-cols-2 gap-px border border-[#452c42]/18 bg-[#452c42]/18 sm:grid-cols-4">
                    {inquiryTopics.map((item) => {
                      const checked = topic === item.label;
                      return (
                        <label
                          key={item.code}
                          className={`relative flex min-h-14 cursor-pointer flex-col justify-between p-3 text-left transition-colors has-[:focus-visible]:z-10 has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-[#583555] ${checked ? "bg-[#27172d] text-[#fbf4e9]" : "bg-[#fbf4e9] text-[#27172d] hover:bg-[#f2e6d5]"}`}
                        >
                          <input
                            type="radio"
                            name="topic"
                            value={item.label}
                            checked={checked}
                            onChange={() => setTopic(item.label)}
                            className="sr-only"
                          />
                          <span className={`text-[0.62rem] font-extrabold tracking-[0.14em] ${checked ? "text-[#ffdc9a]" : "text-[#77536f]"}`}>
                            {item.code}
                          </span>
                          <span className="mt-1 text-xs leading-tight font-bold">
                            {item.label}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                <div data-contact-item className="grid gap-6 group-target/contact:transform-none! group-target/contact:opacity-100! has-[:focus-visible]:opacity-100! sm:grid-cols-2">
                  <div className="flex flex-col gap-1">
                    <label htmlFor="contact-name" className="text-[0.68rem] font-extrabold tracking-[0.14em] text-[#583555] uppercase">
                      02 — Full name <span aria-hidden="true" className="text-[#9e471b]">*</span>
                    </label>
                    <input
                      ref={nameRef}
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      enterKeyHint="next"
                      value={name}
                      aria-invalid={errors.name ? "true" : "false"}
                      aria-describedby={errors.name ? nameErrorId : undefined}
                      onChange={(event) => handleInputChange("name", event.target.value, event.currentTarget)}
                      onBlur={(event) => handleBlur("name", event.target.value, event.currentTarget)}
                      placeholder="Your name"
                      className={`${editorialField} ${errors.name ? editorialFieldError : ""}`}
                    />
                    {errors.name && (
                      <p id={nameErrorId} className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#b42318]">
                        <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-1">
                    <label htmlFor="contact-email" className="text-[0.68rem] font-extrabold tracking-[0.14em] text-[#583555] uppercase">
                      03 — Email address <span aria-hidden="true" className="text-[#9e471b]">*</span>
                    </label>
                    <input
                      ref={emailRef}
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      autoCorrect="off"
                      autoCapitalize="none"
                      spellCheck={false}
                      enterKeyHint="next"
                      value={email}
                      aria-invalid={errors.email ? "true" : "false"}
                      aria-describedby={errors.email ? emailErrorId : undefined}
                      onChange={(event) => handleInputChange("email", event.target.value, event.currentTarget)}
                      onBlur={(event) => handleBlur("email", event.target.value, event.currentTarget)}
                      placeholder="you@example.com"
                      className={`${editorialField} ${errors.email ? editorialFieldError : ""}`}
                    />
                    {errors.email && (
                      <p id={emailErrorId} className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#b42318]">
                        <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                        {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div data-contact-item className="flex flex-col gap-1 group-target/contact:transform-none! group-target/contact:opacity-100! has-[:focus-visible]:opacity-100!">
                  <label htmlFor="contact-scope" className="text-[0.68rem] font-extrabold tracking-[0.14em] text-[#583555] uppercase">
                    04 — Language or scope <span className="font-semibold tracking-normal text-[#614e61] normal-case">(optional)</span>
                  </label>
                  <span id={scopeHintId} className="text-xs text-[#614e61]">
                    Target language, delivery mode or volume if known.
                  </span>
                  <input
                    id="contact-scope"
                    name="scope"
                    type="text"
                    enterKeyHint="next"
                    value={scope}
                    aria-describedby={scopeHintId}
                    onChange={(event) => setScope(event.target.value)}
                    placeholder="e.g. Spanish B1, or 20-language image capture pilot"
                    className={editorialField}
                  />
                </div>

                <div data-contact-item className="flex flex-col gap-1 group-target/contact:transform-none! group-target/contact:opacity-100! has-[:focus-visible]:opacity-100!">
                  <label htmlFor="contact-message" className="text-[0.68rem] font-extrabold tracking-[0.14em] text-[#583555] uppercase">
                    05 — How can we help? <span aria-hidden="true" className="text-[#9e471b]">*</span>
                  </label>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={2}
                    required
                    minLength={10}
                    value={message}
                    aria-invalid={errors.message ? "true" : "false"}
                    aria-describedby={errors.message ? messageErrorId : undefined}
                    onChange={(event) => handleInputChange("message", event.target.value, event.currentTarget)}
                    onBlur={(event) => handleBlur("message", event.target.value, event.currentTarget)}
                    placeholder={activeTopic.placeholder}
                    className={`${editorialField} min-h-16 resize-y ${errors.message ? editorialFieldError : ""}`}
                  />
                  {errors.message && (
                    <p id={messageErrorId} className="mt-1 flex items-center gap-1.5 text-xs font-semibold text-[#b42318]">
                      <AlertCircle size={14} aria-hidden="true" className="shrink-0" />
                      {errors.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-3 pt-2">
                <div data-contact-item className="flex flex-wrap items-center justify-between gap-4 group-target/contact:transform-none! group-target/contact:opacity-100! has-[:focus-visible]:opacity-100!">
                  <p className="text-xs leading-5 text-[#614e61]">
                    Prepares a structured inquiry brief for our team.
                  </p>
                  <button
                    type="submit"
                    className="group inline-flex min-h-12 cursor-pointer items-center gap-4 rounded-sm bg-[#27172d] px-6 text-sm font-extrabold text-[#fcfaf4] transition-colors hover:bg-[#583555] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#583555]"
                  >
                    Send inquiry
                    <ArrowUpRight size={16} aria-hidden="true" className="text-[#ffdc9a] motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                  </button>
                </div>

                {draftUrl && (
                  <div className="flex flex-wrap items-center justify-between gap-3 rounded-sm border border-[#71496a]/28 bg-[#f3e7d5]/70 px-4 py-3 text-xs text-[#27172d]">
                    <span>Inquiry draft prepared.</span>
                    <div className="flex items-center gap-4">
                      <button
                        type="button"
                        onClick={copySummary}
                        className="inline-flex min-h-9 cursor-pointer items-center gap-1.5 font-bold text-[#583555] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#583555]"
                      >
                        {copiedSummary ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
                        {copiedSummary ? "Copied text" : "Copy message"}
                      </button>
                      <a
                        href={draftUrl}
                        className="inline-flex min-h-9 items-center gap-1 font-bold text-[#583555] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#583555]"
                      >
                        Open email app <ArrowUpRight size={13} aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                )}
              </div>

              <p role="status" aria-live="polite" className="sr-only">
                {statusMessage}
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
