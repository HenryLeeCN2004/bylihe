"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { works } from "@/app/data/works";
import { researchItems } from "@/app/data/research";
import { siteCopy, t } from "@/app/data/site";
import { useLanguage } from "./LanguageProvider";

type MegaMenuId = "work" | "research";

const navItems = [
  { id: "work", label: siteCopy.nav.work, href: "/#work", hasMega: true },
  { id: "research", label: siteCopy.nav.research, href: "/#research", hasMega: true },
  { id: "about", label: siteCopy.nav.about, href: "/#about", hasMega: false },
  { id: "contact", label: siteCopy.nav.contact, href: "/#contact", hasMega: false }
] satisfies Array<{ id: MegaMenuId | "about" | "contact"; label: typeof siteCopy.nav.work; href: string; hasMega: boolean }>;

export default function Header({ forceDark = false }: { forceDark?: boolean }) {
  const { language, toggleLanguage } = useLanguage();
  const [isDark, setIsDark] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [activeMega, setActiveMega] = useState<MegaMenuId | null>(null);
  const [canHoverMega, setCanHoverMega] = useState(false);
  const [query, setQuery] = useState("");
  const inputRef = useRef<HTMLInputElement | null>(null);
  const headerIsDark = forceDark || isDark;
  const searchResults = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return works;
    return works.filter((work) => {
      const searchable = [
        t(work.title, language),
        t(work.subtitle, language),
        t(work.description, language),
        work.year,
        ...work.category.map((category) => t(category, language))
      ]
        .join(" ")
        .toLowerCase();
      return searchable.includes(normalizedQuery);
    });
  }, [language, query]);
  const megaMenus = useMemo(() => {
    return {
      work: {
        eyebrow: "Work",
        primary: works.map((work) => ({
          label: t(work.title, language),
          href: `/work/${work.slug}`
        }))
      },
      research: {
        eyebrow: "Research",
        primary: researchItems.slice(0, 4).map((item) => ({
          label: `${item.venue} · ${item.year}`,
          description: t(item.title, language),
          href: `/research/${item.slug}`
        }))
      }
    };
  }, [language]);
  const activeMegaMenu = canHoverMega && activeMega ? megaMenus[activeMega] : null;

  useEffect(() => {
    const mediaQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    const updateHoverMode = () => {
      setCanHoverMega(mediaQuery.matches);
      if (!mediaQuery.matches) {
        setActiveMega(null);
      }
    };

    updateHoverMode();
    mediaQuery.addEventListener("change", updateHoverMode);
    return () => mediaQuery.removeEventListener("change", updateHoverMode);
  }, []);

  useEffect(() => {
    const updateHeaderTone = () => {
      const sampleX = Math.min(window.innerWidth - 1, Math.max(0, window.innerWidth / 2));
      const sampleY = 56; // 导航切色检测点：放在 Header 下方，才能判断下面是否是黑色区域
      const isOverDark = document
        .elementsFromPoint(sampleX, sampleY)
        .some((element) => element instanceof HTMLElement && Boolean(element.closest(".dark-band")));
      setIsDark(isOverDark);
    };

    updateHeaderTone();
    window.addEventListener("scroll", updateHeaderTone, { passive: true });
    window.addEventListener("resize", updateHeaderTone);
    return () => {
      window.removeEventListener("scroll", updateHeaderTone);
      window.removeEventListener("resize", updateHeaderTone);
    };
  }, []);

  useEffect(() => {
    if (!searchOpen) return;
    inputRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [searchOpen]);

  const isExpanded = Boolean(activeMegaMenu || searchOpen);

  return (
    <header
      onMouseLeave={() => {
        setActiveMega(null);
        if (canHoverMega) {
          setSearchOpen(false);
        }
      }}
      className={`fixed inset-x-0 top-0 z-50 backdrop-blur-2xl transition-colors duration-300 ${
        isExpanded
          ? headerIsDark
            ? "bg-[#111113]/96"
            : "bg-[#f5f5f7]/96"
          : headerIsDark
            ? "border-b border-white/[0.08] bg-black/20"
            : "border-b border-black/[0.06] bg-[#f5f5f7]/74"
      }`}
    >
      <nav className={`site-shell flex h-14 items-center justify-between gap-3 text-[13px] transition-colors duration-300 sm:h-12 ${headerIsDark ? "text-white" : "text-black/72"}`}>
        <a
          href="/"
          onClick={() => {
            setActiveMega(null);
            setSearchOpen(false);
          }}
          className={`flex h-11 shrink-0 items-center whitespace-nowrap font-medium transition ${headerIsDark ? "text-white hover:text-white" : "text-black/86 hover:text-black"}`}
        >
          Henry Lee
        </a>
        <div className="no-scrollbar flex min-w-0 flex-1 items-center justify-end gap-2 overflow-x-auto sm:gap-7">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onMouseEnter={() => {
                if (!canHoverMega) return;
                setSearchOpen(false);
                setActiveMega(item.hasMega ? item.id : null);
              }}
              onClick={() => {
                setSearchOpen(false);
                setActiveMega(null);
              }}
              className={`flex h-11 shrink-0 items-center whitespace-nowrap px-1 transition duration-300 ${headerIsDark ? "hover:text-white" : "hover:text-black"}`}
            >
              {t(item.label, language)}
            </a>
          ))}
          <button
            type="button"
            onMouseEnter={() => {
              if (!canHoverMega) return;
              setActiveMega(null);
              setSearchOpen(false);
            }}
            onClick={() => {
              setActiveMega(null);
              setSearchOpen(false);
              toggleLanguage();
            }}
            className={`flex h-9 shrink-0 items-center rounded-full px-3 text-[12px] font-medium transition duration-300 ${
              headerIsDark
                ? "border border-white/[0.12] bg-white px-3 py-1 text-black/70 hover:bg-white/90"
                : "border border-black/[0.08] bg-white text-black/64 hover:border-black hover:bg-black hover:text-white"
            }`}
            aria-label={language === "en" ? "Switch to Chinese" : "切换到英文"}
          >
            {language === "en" ? "中文" : "EN"}
          </button>
          <button
            type="button"
            onMouseEnter={() => {
              if (!canHoverMega) return;
              setActiveMega(null);
              setSearchOpen(true);
            }}
            onClick={() => {
              setActiveMega(null);
              setSearchOpen((open) => (canHoverMega ? true : !open));
            }}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full transition duration-300 ${
              headerIsDark
                ? "text-white hover:bg-white/10 hover:text-white"
                : "text-black/58 hover:bg-black/[0.06] hover:text-black"
            }`}
            aria-label={language === "zh" ? "搜索作品" : "Search work"}
            aria-expanded={searchOpen}
          >
            <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
              <circle
                cx="11"
                cy="11"
                r="7"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
              />
              <path
                d="M16.2 16.2L21 21"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="2.2"
              />
            </svg>
          </button>
        </div>
      </nav>
      {activeMegaMenu ? (
        <>
          <div
            className={`mega-menu-scrim pointer-events-none fixed inset-x-0 bottom-0 top-14 z-40 backdrop-blur-xl transition duration-300 sm:top-12 ${
              headerIsDark ? "bg-black/44" : "bg-white/58"
            }`}
            aria-hidden="true"
          />
          <div
            className={`mega-menu-panel relative z-50 shadow-[0_28px_80px_rgba(0,0,0,0.18)] transition duration-300 ${
              headerIsDark
                ? "border-b border-white/[0.08] bg-[#111113]/96 text-white backdrop-blur-2xl"
                : "border-b border-black/[0.06] bg-[#f5f5f7]/96 text-black backdrop-blur-2xl"
            }`}
          >
            <div className="site-shell max-h-[calc(100vh-4rem)] overflow-y-auto py-7 sm:py-9">
              <div>
                <p className="mega-menu-item text-sm font-medium opacity-38" style={{ animationDelay: "35ms" }}>{activeMegaMenu.eyebrow}</p>
                <div className="mt-5 grid gap-3">
                  {activeMegaMenu.primary.map((link, index) => {
                    const description =
                      "description" in link && typeof link.description === "string"
                        ? link.description
                        : null;

                    return (
                      <a
                        key={`${activeMega}-${link.href}-${link.label}`}
                        href={link.href}
                        onClick={() => setActiveMega(null)}
                        className="mega-menu-item block max-w-3xl rounded-sm py-0.5 opacity-88 transition duration-300 hover:opacity-100"
                        style={{ animationDelay: `${55 + index * 25}ms` }}
                      >
                        <span className="block text-[clamp(1.15rem,1.65vw,1.85rem)] font-semibold leading-[1.16] tracking-normal">
                          {link.label}
                        </span>
                        {description ? (
                          <span className="mt-1 block max-w-2xl overflow-hidden text-sm font-medium leading-relaxed opacity-48 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                            {description}
                          </span>
                        ) : null}
                      </a>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </>
      ) : null}
      {searchOpen ? (
        <>
          <div
            className={`mega-menu-scrim pointer-events-none fixed inset-x-0 bottom-0 top-14 z-40 backdrop-blur-xl transition duration-300 sm:top-12 ${
              headerIsDark ? "bg-black/44" : "bg-white/58"
            }`}
            aria-hidden="true"
          />
        <div className={`mega-menu-panel relative z-50 shadow-[0_28px_80px_rgba(0,0,0,0.18)] ${
          headerIsDark
            ? "border-b border-white/[0.08] bg-[#111113]/96 text-white backdrop-blur-2xl"
            : "border-b border-black/[0.06] bg-[#f5f5f7]/96 text-black backdrop-blur-2xl"
        }`}>
          <div className="site-shell py-7 sm:py-8">
            <label className="mega-menu-item flex items-center gap-4 border-b border-current/12 pb-4" style={{ animationDelay: "45ms" }}>
              <svg className="h-5 w-5 opacity-44" viewBox="0 0 24 24" aria-hidden="true">
                <circle
                  cx="11"
                  cy="11"
                  r="7"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                />
                <path
                  d="M16.2 16.2L21 21"
                  fill="none"
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeWidth="2.2"
                />
              </svg>
              <input
                ref={inputRef}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder={language === "zh" ? "搜索作品、标签或年份" : "Search projects, tags, or years"}
                className="min-w-0 flex-1 bg-transparent text-xl font-semibold tracking-normal outline-none placeholder:text-current/32 sm:text-2xl"
              />
            </label>
            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {searchResults.slice(0, 6).map((work, index) => (
                <a
                  key={work.slug}
                  href={`/work/${work.slug}`}
                  onClick={() => setSearchOpen(false)}
                  className={`mega-menu-item rounded-[18px] border p-4 transition duration-300 ${
                    headerIsDark
                      ? "border-white/10 bg-white/[0.04] hover:border-white/24 hover:bg-white/[0.08]"
                      : "border-black/[0.08] bg-white/70 hover:border-black/18 hover:bg-white"
                  }`}
                  style={{ animationDelay: `${70 + index * 25}ms` }}
                >
                  <p className="text-xs font-medium uppercase tracking-[0.16em] opacity-42">{work.year}</p>
                  <p className="mt-3 text-lg font-semibold">{t(work.title, language)}</p>
                  <p className="mt-1 line-clamp-2 text-sm leading-relaxed opacity-56">
                    {t(work.subtitle, language)}
                  </p>
                </a>
              ))}
              {searchResults.length === 0 ? (
                <p className="mega-menu-item text-sm opacity-52" style={{ animationDelay: "90ms" }}>
                  {language === "zh" ? "没有找到匹配的作品。" : "No matching projects found."}
                </p>
              ) : null}
            </div>
          </div>
        </div>
        </>
      ) : null}
    </header>
  );
}
