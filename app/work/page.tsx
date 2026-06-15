"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { works } from "@/app/data/works";
import { t } from "@/app/data/site";

const practiceLinks = [
  {
    label: { en: "Product Design", zh: "产品设计" },
    match: "Product Design"
  },
  {
    label: { en: "HCI Systems", zh: "HCI 系统" },
    match: "HCI"
  },
  {
    label: { en: "AI Research", zh: "AI 研究" },
    match: "AI"
  },
  {
    label: { en: "Industrial Design", zh: "工业设计" },
    match: "Industrial"
  }
];

export default function AllWorksPage() {
  const { language } = useLanguage();
  const [activeSlug, setActiveSlug] = useState(works[0]?.slug ?? "");
  const activeWork = works.find((work) => work.slug === activeSlug) ?? works[0];
  const years = useMemo(() => Array.from(new Set(works.map((work) => work.year))).sort().reverse(), []);

  return (
    <>
      <Header forceDark />
      <main className="dark-band min-h-screen pt-24 text-white">
        <section className="site-shell pb-24 pt-4">
          <a
            href="/#work"
            className="mb-12 inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-sm font-medium text-white/72 transition duration-300 hover:border-white/28 hover:bg-white hover:text-black"
          >
            <span aria-hidden="true">←</span>
            {language === "zh" ? "返回" : "Back"}
          </a>
          <Reveal className="grid gap-14 lg:grid-cols-[1.3fr_0.8fr_0.9fr] lg:gap-20">
            <div>
              <p className="text-sm font-medium text-white/38">
                {language === "zh" ? "探索作品" : "Explore Work"}
              </p>
              <div className="mt-8 space-y-3">
                {works.map((work) => {
                  const isActive = activeWork?.slug === work.slug;
                  return (
                    <a
                      key={work.slug}
                      href={`/work/${work.slug}`}
                      onMouseEnter={() => setActiveSlug(work.slug)}
                      onFocus={() => setActiveSlug(work.slug)}
                      className={`group flex items-center justify-between gap-5 rounded-sm py-1 text-[clamp(2rem,3.5vw,4rem)] font-semibold leading-[1.06] tracking-normal transition duration-300 ${
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      }`}
                    >
                      <span>{t(work.title, language)}</span>
                      <span className={`text-2xl transition duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                        →
                      </span>
                    </a>
                  );
                })}
              </div>
              <div className="mt-10 grid gap-3 text-lg font-semibold text-white/74">
                <a href="/#research" className="w-fit transition duration-300 hover:text-white">
                  {language === "zh" ? "查看研究" : "View research"}
                </a>
              </div>
            </div>

            <div className="space-y-10 pt-1">
              <div>
                <p className="text-sm font-medium text-white/34">
                  {language === "zh" ? "按实践方式" : "By practice"}
                </p>
                <div className="mt-8 grid gap-4 text-xl font-semibold text-white/78">
                  {practiceLinks.map((item) => {
                    const count = works.filter((work) =>
                      work.category.some((category) => t(category, "en").includes(item.match))
                    ).length;
                    return (
                      <button
                        key={item.match}
                        type="button"
                        onMouseEnter={() => {
                          const matched = works.find((work) =>
                            work.category.some((category) => t(category, "en").includes(item.match))
                          );
                          if (matched) setActiveSlug(matched.slug);
                        }}
                        className="flex w-fit items-baseline gap-3 text-left transition duration-300 hover:text-white"
                      >
                        <span>{t(item.label, language)}</span>
                        <span className="text-sm text-white/34">{String(count).padStart(2, "0")}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-sm font-medium text-white/34">
                  {language === "zh" ? "年份" : "Years"}
                </p>
                <div className="mt-7 flex flex-wrap gap-3">
                  {years.map((year) => (
                    <button
                      key={year}
                      type="button"
                      onMouseEnter={() => {
                        const matched = works.find((work) => work.year === year);
                        if (matched) setActiveSlug(matched.slug);
                      }}
                      className="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-white/58 transition duration-300 hover:border-white/28 hover:text-white"
                    >
                      {year}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {activeWork ? (
              <aside className="pt-1">
                <p className="text-sm font-medium text-white/34">
                  {language === "zh" ? "当前项目" : "Project preview"}
                </p>
                <a href={`/work/${activeWork.slug}`} className="group mt-8 block">
                  <div className="overflow-hidden rounded-[22px] bg-white/[0.06]">
                    {activeWork.coverImage ? (
                      <img
                        src={activeWork.coverImage}
                        alt={t(activeWork.title, language)}
                        className="aspect-[4/3] w-full object-cover opacity-88 transition duration-500 group-hover:scale-[1.025] group-hover:opacity-100"
                      />
                    ) : (
                      <div className="aspect-[4/3] bg-white/[0.08]" />
                    )}
                  </div>
                  <div className="mt-7 flex items-center gap-3 text-sm text-white/42">
                    <span>{activeWork.year}</span>
                    <span className="h-1 w-1 rounded-full bg-white/24" />
                    <span>{activeWork.category.map((category) => t(category, language)).join(" / ")}</span>
                  </div>
                  <h2 className="mt-4 text-3xl font-semibold leading-[1.04] tracking-normal text-white">
                    {t(activeWork.subtitle, language)}
                  </h2>
                  <p className="mt-5 text-lg font-light leading-relaxed text-white/58">
                    {t(activeWork.description, language)}
                  </p>
                  <span className="mt-7 inline-flex text-sm font-semibold text-white/72 transition duration-300 group-hover:text-white">
                    {language === "zh" ? "打开项目" : "Open project"} →
                  </span>
                </a>
              </aside>
            ) : null}
          </Reveal>
        </section>
      </main>
    </>
  );
}
