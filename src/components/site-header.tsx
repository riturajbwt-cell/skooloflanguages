"use client";

import { ArrowDownRight, ArrowUpRight, ChevronDown, Menu, Search, X } from "lucide-react";
import Link from "next/link";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
  type PointerEvent as ReactPointerEvent,
  type ReactNode,
} from "react";
import { BrandLogo } from "./brand-logo";
import {
  aboutLinks,
  courseGuides,
  courseLinks,
  courseTracks,
  coursesId,
  deliveryId,
  enterpriseAnchor,
  enterpriseId,
  enterpriseServices,
  languageGroups,
  languagesId,
  navigation,
  pageWidth,
  trainingLanguages,
  type MenuId,
} from "./site-content";

const MenuNavigation = createContext<(menu: MenuId, trigger: HTMLElement) => void>(() => {});
const desktopQuery = "(min-width: 64rem)";

function isDesktopMouse(event: ReactPointerEvent<HTMLElement>) {
  return event.pointerType === "mouse" && window.matchMedia(desktopQuery).matches;
}

function RollingLabel({ children }: { children: string }) {
  return (
    <span className="relative inline-block overflow-hidden leading-[1.4]">
      <span className="sr-only">{children}</span>
      <span aria-hidden="true" className="relative block motion-safe:transition-transform motion-safe:duration-[420ms] motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:group-hover/nav:-translate-y-full motion-safe:group-focus-visible/nav:-translate-y-full">
        <span className="block">{children}</span>
        <span className="absolute top-full left-0 block">{children}</span>
      </span>
    </span>
  );
}

export function MenuButton({
  menu,
  children,
  className,
}: {
  menu: MenuId;
  children: ReactNode;
  className: string;
}) {
  const openMenu = useContext(MenuNavigation);

  return (
    <button
      type="button"
      aria-controls={`menu-${menu}`}
      className={`cursor-pointer ${className}`}
      onClick={(event) => openMenu(menu, event.currentTarget)}
    >
      {children}
    </button>
  );
}

function LanguageDirectory() {
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const groups = languageGroups.map(({ name, languages }) => ({
    name,
    languages: languages.filter((language) => language.toLowerCase().includes(term)),
  }));
  const count = groups.reduce((total, group) => total + group.languages.length, 0);

  return (
    <div className="min-w-0">
      <label className="mb-5 flex w-full max-w-sm items-center gap-2.5 rounded-lg border border-white/18 bg-white/6 px-3.5 focus-within:border-nav-gold lg:mb-6">
        <Search aria-hidden="true" className="size-4 shrink-0 text-nav-gold" />
        <span className="sr-only">Search languages</span>
        <input
          type="search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Find a language"
          className="min-w-0 flex-1 bg-transparent py-2.5 text-sm font-medium text-paper outline-none placeholder:text-nav-muted [color-scheme:dark]"
        />
      </label>
      <p aria-live="polite" className="sr-only">{count} language results</p>
      <div className="grid grid-cols-2 gap-x-4 gap-y-5 sm:grid-cols-3 lg:gap-x-8">
        {groups.map(({ name, languages }) => languages.length > 0 && (
          <div key={name}>
            <h3 className="mb-2 text-[0.65rem] font-extrabold tracking-[0.13em] text-nav-gold uppercase">{name}</h3>
            <ul role="list" className="space-y-1.5 text-[0.83rem] leading-5 text-paper">
              {languages.map((language) => <li key={language}>{language}</li>)}
            </ul>
          </div>
        ))}
        {count === 0 && <p className="col-span-full text-sm text-nav-muted">No languages match your search.</p>}
      </div>
    </div>
  );
}

type MegaMenuId = Exclude<MenuId, "about">;

const menuIntro: Record<MegaMenuId, string> = {
  enterprise: "Multilingual data, language operations and training for global teams and institutions.",
  courses: "Practical language training for work, study and travel.",
};

type MenuLink = { label: string; href: string };

function MenuAction({ link, onNavigate }: { link: MenuLink; onNavigate: () => void }) {
  const Arrow = link.href.startsWith("#") ? ArrowDownRight : ArrowUpRight;
  const className = "group flex min-h-10 items-center justify-between gap-2 py-2 text-[0.84rem] font-medium text-paper transition-colors hover:text-nav-gold focus-visible:outline-nav-gold";

  if (link.href.startsWith("/blog/")) {
    return (
      <Link href={link.href} onClick={onNavigate} className={className}>
        {link.label}
        <Arrow aria-hidden="true" className="size-3.5 shrink-0 text-nav-gold/65 transition-colors group-hover:text-nav-gold" />
      </Link>
    );
  }

  return (
    <a href={link.href} onClick={onNavigate} className={className}>
      {link.label}
      <Arrow aria-hidden="true" className="size-3.5 shrink-0 text-nav-gold/65 transition-colors group-hover:text-nav-gold" />
    </a>
  );
}

function MenuLinks({ links, onNavigate }: { links: readonly MenuLink[]; onNavigate: () => void }) {
  return (
    <ul role="list" className="divide-y divide-white/12">
      {links.map((link) => (
        <li key={link.label}>
          <MenuAction link={link} onNavigate={onNavigate} />
        </li>
      ))}
    </ul>
  );
}

const enterpriseMenuGroups = enterpriseServices.filter((service) => service.capabilities);
const enterpriseMenuLinks = enterpriseServices.filter((service) => !service.capabilities);

function EnterpriseMenu({ onNavigate }: { onNavigate: () => void }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4 xl:gap-6">
      {enterpriseMenuGroups.map((service, index) => (
        <div key={service.id} className={`min-w-0 rounded-lg border border-white/12 bg-white/4 px-3.5 pt-0.5 pb-1 motion-safe:transition-[opacity,translate] motion-safe:duration-350 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0 ${index === 0 ? "motion-safe:delay-50" : "motion-safe:delay-100"}`}>
          <h3 className="border-b border-white/12">
            <a href={`#${enterpriseAnchor(service.id)}`} onClick={onNavigate} className="flex min-h-11 items-center justify-between gap-1.5 py-2 text-sm leading-5 font-bold text-nav-gold hover:text-paper focus-visible:outline-nav-gold">
              {service.label}
              <ArrowDownRight size={15} aria-hidden="true" className="shrink-0" />
            </a>
          </h3>
          <MenuLinks links={service.capabilities?.map((item) => ({ label: item.label, href: `#${enterpriseAnchor(item.id)}` })) ?? []} onNavigate={onNavigate} />
        </div>
      ))}
      <div className="min-w-0 rounded-lg border border-white/12 bg-white/4 px-3.5 pt-0.5 pb-1 motion-safe:transition-[opacity,translate] motion-safe:delay-150 motion-safe:duration-350 motion-safe:starting:translate-y-2 motion-safe:starting:opacity-0 sm:max-lg:col-span-2">
        <h3 className="flex min-h-11 items-center border-b border-white/12 py-2 text-sm font-bold text-nav-gold">Training &amp; support</h3>
        <MenuLinks links={enterpriseMenuLinks.map((service) => ({ label: service.label, href: `#${enterpriseAnchor(service.id)}` }))} onNavigate={onNavigate} />
      </div>
    </div>
  );
}

function MegaMenu({
  menu,
  title,
  open,
  onNavigate,
}: {
  menu: MegaMenuId;
  title: string;
  open: boolean;
  onNavigate: () => void;
}) {
  return (
    <section
      id={`menu-${menu}`}
      aria-labelledby={`menu-heading-${menu}`}
      data-lenis-prevent
      hidden={!open}
      className="border-t border-white/12 bg-nav-surface text-paper lg:absolute lg:inset-x-0 lg:top-full lg:max-h-[calc(100dvh-86px)] lg:overflow-y-auto lg:overscroll-contain lg:border-b lg:shadow-[0_22px_44px_-22px_#0f0518e8]"
    >
      {open && (
        <div className={`${pageWidth} grid gap-5 py-4 motion-safe:transition-[opacity,translate] motion-safe:duration-300 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:starting:-translate-y-1 motion-safe:starting:opacity-0 lg:grid-cols-[minmax(14.5rem,0.26fr)_minmax(0,0.74fr)] lg:gap-8 lg:py-7 xl:gap-10`}>
          <div className="flex flex-col justify-between gap-5 rounded-xl border border-white/12 bg-linear-to-br from-[#392346] to-[#241630] p-4 lg:p-5">
            <div>
              <h2 tabIndex={-1} id={`menu-heading-${menu}`} className="font-display text-[2.25rem] leading-none text-nav-gold outline-none">
                {title}
              </h2>
              <p className="mt-2.5 text-[0.84rem] leading-6 text-nav-muted">{menuIntro[menu]}</p>

              {menu === "courses" && (
                <div className="mt-4 space-y-4 border-t border-white/12 pt-4">
                  <div>
                    <p className="mb-2 text-[0.65rem] font-extrabold tracking-[0.13em] text-nav-gold uppercase">
                      Learning Tracks
                    </p>
                    <ul role="list" className="flex flex-wrap gap-1.5">
                      {courseTracks.map((track) => (
                        <li
                          key={track}
                          className="rounded-full border border-white/12 bg-white/5 px-2.5 py-0.5 text-[0.74rem] font-medium text-paper/90"
                        >
                          {track}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <dl className="grid grid-cols-2 gap-3 border-t border-white/12 pt-3.5">
                    <div>
                      <dt className="text-[0.68rem] leading-tight text-nav-muted">Core curriculum</dt>
                      <dd className="mt-1 font-display text-[1.45rem] leading-none text-paper">8 languages</dd>
                    </div>
                    <div>
                      <dt className="text-[0.68rem] leading-tight text-nav-muted">Learners trained</dt>
                      <dd className="mt-1 font-display text-[1.45rem] leading-none text-paper">~10,000</dd>
                    </div>
                  </dl>
                </div>
              )}
            </div>

            <div className="border-t border-white/12 pt-2">
              <a
                href={`#${menu === "enterprise" ? enterpriseId : coursesId}`}
                onClick={onNavigate}
                className="inline-flex min-h-10 items-center gap-2 text-[0.8rem] font-bold text-nav-gold hover:text-paper focus-visible:outline-nav-gold"
              >
                {menu === "enterprise" ? "Explore all solutions" : "Explore all courses"}
                <ArrowDownRight size={15} aria-hidden="true" />
              </a>
            </div>
          </div>

          {menu === "enterprise" && <EnterpriseMenu onNavigate={onNavigate} />}

          {menu === "courses" && (
            <div className="grid gap-5 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] xl:gap-9">
              <div className="min-w-0">
                <h3 className="mb-2 text-sm font-bold text-nav-gold">
                  <a href={`#${languagesId}`} onClick={onNavigate} className="inline-flex items-center gap-2 hover:text-paper focus-visible:outline-nav-gold">
                    Languages Offered <ArrowDownRight size={15} aria-hidden="true" />
                  </a>
                </h3>
                <p className="mb-4 text-[0.82rem] leading-5 text-nav-muted">
                  Courses in {trainingLanguages.join(", ")} (A1 to B2). Search our wider language coverage below.
                </p>
                <LanguageDirectory />
              </div>
              <div className="flex flex-col gap-4">
                <div className="min-w-0 rounded-lg border border-white/12 bg-white/4 px-3.5 pt-0.5 pb-1">
                  <h3 className="flex min-h-11 items-center border-b border-white/12 py-2 text-sm font-bold text-nav-gold">
                    Programmes &amp; Enrollment
                  </h3>
                  <MenuLinks
                    links={[
                      courseLinks.custom,
                      { label: "Delivery Modes (Online, Hybrid, Classroom)", href: `#${deliveryId}` },
                      courseLinks.enroll,
                    ]}
                    onNavigate={onNavigate}
                  />
                </div>
                <div className="min-w-0 rounded-lg border border-white/12 bg-white/4 px-3.5 pt-0.5 pb-1">
                  <h3 className="flex min-h-11 items-center border-b border-white/12 py-2 text-sm font-bold text-nav-gold">
                    Learner Guides
                  </h3>
                  <MenuLinks links={courseGuides} onNavigate={onNavigate} />
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}

function AboutDropdown({ open, onNavigate }: { open: boolean; onNavigate: () => void }) {
  return (
    <div
      id="menu-about"
      hidden={!open}
      className="max-lg:border-t max-lg:border-white/10 max-lg:bg-white/3 max-lg:px-4 max-lg:py-1 sm:max-lg:px-6 lg:absolute lg:top-[calc(100%-0.35rem)] lg:left-0 lg:z-50 lg:w-64 lg:pt-2"
    >
      {open && (
        <div className="motion-safe:transition-[opacity,translate] motion-safe:duration-200 motion-safe:ease-[cubic-bezier(.22,1,.36,1)] motion-safe:starting:-translate-y-1 motion-safe:starting:opacity-0 lg:rounded-xl lg:border lg:border-white/14 lg:bg-nav-surface lg:p-1.5 lg:shadow-[0_22px_44px_-16px_#0b0413eb]">
          <ul role="list" className="divide-y divide-white/10 lg:space-y-0.5 lg:divide-y-0">
            {aboutLinks.map((link, index) => {
              const Arrow = link.href.startsWith("#") ? ArrowDownRight : ArrowUpRight;
              return (
                <li key={link.label}>
                  <a
                    id={index === 0 ? "menu-heading-about" : undefined}
                    href={link.href}
                    onClick={onNavigate}
                    className="group flex min-h-10 items-center justify-between gap-3 py-2 text-[0.84rem] font-medium text-paper transition-colors hover:text-nav-gold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nav-gold lg:rounded-lg lg:px-3 lg:py-2 lg:hover:bg-white/6"
                  >
                    {link.label}
                    <Arrow aria-hidden="true" className="size-3.5 shrink-0 text-nav-gold/65 transition-colors group-hover:text-nav-gold" />
                  </a>
                </li>
              );
            })}
          </ul>
        </div>
      )}
    </div>
  );
}

export function SiteNavigation({ children }: { children: ReactNode }) {
  const [activeMenu, setActiveMenu] = useState<MenuId | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const focusPanel = useRef(false);
  const hoveredMenu = useRef<MenuId | null>(null);
  const hoverCloseTimer = useRef<number | undefined>(undefined);
  const expanded = mobileOpen || activeMenu !== null;
  const megaOpen = activeMenu === "enterprise" || activeMenu === "courses";
  const surface = mobileOpen || megaOpen ? "open" : scrolled ? "scrolled" : "clear";

  const cancelHoverClose = useCallback(() => {
    window.clearTimeout(hoverCloseTimer.current);
  }, []);

  const closeMenu = useCallback(() => {
    cancelHoverClose();
    hoveredMenu.current = null;
    focusPanel.current = false;
    setActiveMenu(null);
    setMobileOpen(false);
  }, [cancelHoverClose]);

  useEffect(() => {
    const desktop = window.matchMedia(desktopQuery);
    desktop.addEventListener("change", closeMenu);

    return () => {
      desktop.removeEventListener("change", closeMenu);
      cancelHoverClose();
    };
  }, [cancelHoverClose, closeMenu]);

  useEffect(() => {
    const sync = () => setScrolled(window.scrollY > 28);
    const frame = window.requestAnimationFrame(sync);
    window.addEventListener("scroll", sync, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", sync);
    };
  }, []);

  useEffect(() => {
    if (!activeMenu || !focusPanel.current) return;

    focusPanel.current = false;
    document.getElementById(`menu-heading-${activeMenu}`)?.focus({ preventScroll: true });
  }, [activeMenu]);

  useEffect(() => {
    if (mobileOpen) document.querySelector<HTMLElement>("#site-navigation a")?.focus({ preventScroll: true });
  }, [mobileOpen]);

  useEffect(() => {
    if (!expanded) return;

    function dismiss(event: PointerEvent) {
      if (event.target instanceof Node && !header.current?.contains(event.target)) {
        closeMenu();
      }
    }

    function onEscape(event: KeyboardEvent) {
      if (event.key !== "Escape" || event.isComposing) return;

      event.preventDefault();
      if (activeMenu && mobileOpen) {
        setActiveMenu(null);
        opener.current?.focus({ preventScroll: true });
        return;
      }
      closeMenu();
      (mobileOpen ? mobileToggle.current : opener.current)?.focus({ preventScroll: true });
    }

    document.addEventListener("pointerdown", dismiss);
    document.addEventListener("keydown", onEscape);

    return () => {
      document.removeEventListener("pointerdown", dismiss);
      document.removeEventListener("keydown", onEscape);
    };
  }, [activeMenu, closeMenu, expanded, mobileOpen]);

  function queueHoverClose(event: ReactPointerEvent<HTMLElement>) {
    if (!isDesktopMouse(event) || !hoveredMenu.current) return;

    const menu = hoveredMenu.current;
    cancelHoverClose();
    hoverCloseTimer.current = window.setTimeout(() => {
      const panel = document.getElementById(`menu-${menu}`);
      if (hoveredMenu.current === menu && !panel?.contains(document.activeElement)) closeMenu();
    }, 150);
  }

  function openFromHover(menu: MenuId, event: ReactPointerEvent<HTMLLIElement>) {
    if (!isDesktopMouse(event)) return;

    cancelHoverClose();
    if (activeMenu === menu) return;
    if (activeMenu && document.getElementById(`menu-${activeMenu}`)?.contains(document.activeElement)) return;

    hoveredMenu.current = menu;
    opener.current = event.currentTarget.querySelector("button");
    setActiveMenu(menu);
  }

  function openFromPage(menu: MenuId, trigger: HTMLElement) {
    cancelHoverClose();
    hoveredMenu.current = null;
    opener.current = trigger;
    if (activeMenu === menu) {
      document.getElementById(`menu-heading-${menu}`)?.focus({ preventScroll: true });
      return;
    }

    focusPanel.current = true;
    setActiveMenu(menu);
  }

  return (
    <MenuNavigation.Provider value={openFromPage}>
      <div id="top" aria-hidden="true" />
      <header
        ref={header}
        data-surface={surface}
        onPointerEnter={cancelHoverClose}
        onPointerLeave={queueHoverClose}
        onBlur={(event) => {
          if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
        }}
        className="sticky top-0 z-40 -mb-[72px] bg-transparent text-paper transition-[background-color,box-shadow] duration-250 data-[surface=open]:bg-nav-surface data-[surface=scrolled]:bg-nav-surface/94 data-[surface=scrolled]:shadow-[inset_0_-1px_0_#ffffff1f] data-[surface=scrolled]:backdrop-blur-md sm:-mb-[86px]"
      >
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-plum focus:px-4 focus:py-3 focus:text-white">
          Skip to content
        </a>
        <div data-entry-motion className={`${pageWidth} flex min-h-[72px] items-center justify-between gap-4 focus-within:opacity-100! motion-safe:animate-entry-navigation sm:min-h-[86px] lg:gap-5`}>
          <div onPointerEnter={queueHoverClose}>
            <BrandLogo />
          </div>
          <nav
            id="site-navigation"
            aria-label="Primary navigation"
            data-lenis-prevent
            className={`${expanded ? "block" : "hidden"} max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:max-h-[calc(100dvh-72px)] max-lg:overflow-y-auto max-lg:overscroll-contain max-lg:border-y max-lg:border-white/12 max-lg:bg-nav-surface max-lg:shadow-lg sm:max-lg:max-h-[calc(100dvh-86px)] lg:ml-auto lg:block lg:h-[86px]`}
          >
            <ul role="list" className="flex flex-col max-lg:py-2 lg:h-full lg:flex-row lg:items-stretch lg:gap-3 xl:gap-5">
              {navigation.map((item) => (
                <li
                  key={item.label}
                  onPointerEnter={"menu" in item ? (event) => openFromHover(item.menu, event) : queueHoverClose}
                  onBlur={"menu" in item ? (event) => {
                    if (
                      activeMenu === item.menu
                      && event.relatedTarget instanceof Node
                      && !event.currentTarget.contains(event.relatedTarget)
                      && event.relatedTarget !== opener.current
                    ) {
                      setActiveMenu(null);
                    }
                  } : undefined}
                  className={"menu" in item && item.menu === "about" ? "lg:relative lg:flex lg:items-stretch" : "lg:flex lg:items-stretch"}
                >
                  {"menu" in item ? (
                    <>
                      <button
                        type="button"
                        aria-expanded={activeMenu === item.menu}
                        aria-controls={`menu-${item.menu}`}
                        className="group/nav flex min-h-11 w-full cursor-pointer items-center justify-between gap-1.5 px-4 text-[0.84rem] font-medium whitespace-nowrap transition-colors hover:text-nav-gold focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nav-gold aria-expanded:text-nav-gold sm:max-lg:px-6 lg:px-1 xl:px-1.5"
                        onClick={(event) => {
                          opener.current = event.currentTarget;
                          cancelHoverClose();
                          if (event.detail > 0 && hoveredMenu.current === item.menu && activeMenu === item.menu) return;

                          hoveredMenu.current = null;
                          setActiveMenu(activeMenu === item.menu ? null : item.menu);
                        }}
                      >
                        <RollingLabel>{item.label}</RollingLabel>
                        <ChevronDown aria-hidden="true" className="size-3.5 motion-safe:transition-transform group-aria-expanded/nav:rotate-180" />
                      </button>
                      {item.menu === "about" ? (
                        <AboutDropdown open={activeMenu === "about"} onNavigate={closeMenu} />
                      ) : (
                        <MegaMenu menu={item.menu} title={item.label} open={activeMenu === item.menu} onNavigate={closeMenu} />
                      )}
                    </>
                  ) : (
                    <a
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={item.href === "#top" ? "page" : undefined}
                      className={`group/nav flex items-center text-[0.84rem] whitespace-nowrap transition-colors focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-nav-gold ${"featured" in item ? "mx-4 my-2 min-h-10 w-fit gap-3 rounded-sm bg-nav-gold px-3.5 font-bold text-ink hover:bg-paper sm:max-lg:mx-6 lg:mx-0 lg:my-auto" : "min-h-11 gap-1.5 px-4 font-medium hover:text-nav-gold sm:max-lg:px-6 lg:px-1 xl:px-1.5"}`}
                    >
                      {item.href === "#top" && <span aria-hidden="true" className="size-1.5 rounded-full bg-marigold" />}
                      <RollingLabel>{item.label}</RollingLabel>
                      {"featured" in item && <ArrowUpRight size={16} aria-hidden="true" className="motion-safe:transition-transform motion-safe:group-hover/nav:translate-x-0.5 motion-safe:group-hover/nav:-translate-y-0.5" />}
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2 lg:hidden" onPointerEnter={queueHoverClose}>
            <button
              ref={mobileToggle}
              type="button"
              aria-expanded={expanded}
              aria-controls="site-navigation"
              className="inline-flex min-h-10 cursor-pointer items-center gap-2 rounded-sm border border-white/45 px-3.5 text-sm font-semibold hover:border-nav-gold hover:text-nav-gold lg:hidden"
              onClick={(event) => {
                if (expanded) {
                  closeMenu();
                } else {
                  opener.current = event.currentTarget;
                  setMobileOpen(true);
                }
              }}
            >
              {expanded ? "Close" : "Menu"}
              {expanded ? <X size={16} aria-hidden="true" /> : <Menu size={16} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </header>
      {children}
    </MenuNavigation.Provider>
  );
}
