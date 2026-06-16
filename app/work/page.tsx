"use client";

import { useMemo, useState } from "react";
import Header from "@/components/Header";
import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import { researchItems } from "@/app/data/research";
import { works } from "@/app/data/works";
import { t } from "@/app/data/site";

type ActivePreview = {
  type: "work" | "research";
  slug: string;
};

export default function AllWorksPage() {
  const { language } = useLanguage();
  const [activePreview, setActivePreview] = useState<ActivePreview>({
    type: "work",
    slug: works[0]?.slug ?? ""
  });
  const sortedResearch = useMemo(
    () => [...researchItems].sort((a, b) => Number(b.year) - Number(a.year)),
    []
  );
  const activeWork =
    activePreview.type === "work"
      ? works.find((work) => work.slug === activePreview.slug) ?? works[0]
      : null;
  const activeResearch =
    activePreview.type === "research"
      ? sortedResearch.find((item) => item.slug === activePreview.slug) ?? sortedResearch[0]
      : null;
  const previewHref = activeWork
    ? `/work/${activeWork.slug}`
    : activeResearch
      ? `/research/${activeResearch.slug}`
      : "#";
  const previewImage = activeWork
    ? activeWork.coverImage
    : activeResearch
      ? activeResearch.coverImage ?? activeResearch.heroImage ?? activeResearch.poster
      : undefined;
  const previewTitle = activeWork
    ? t(activeWork.subtitle, language)
    : activeResearch
      ? t(activeResearch.title, language)
      : "";
  const previewDescription = activeWork
    ? t(activeWork.description, language)
    : activeResearch
      ? t(activeResearch.abstract, language)
      : "";
  const previewMeta = activeWork
    ? [activeWork.year, activeWork.category.map((category) => t(category, language)).join(" / ")]
    : activeResearch
      ? [
          activeResearch.year,
          activeResearch.venue,
          activeResearch.tags.map((tag) => t(tag, language)).join(" / ")
        ]
      : [];

  return (
    <>
      <Header forceDark />
      <main className="dark-band min-h-screen pt-20 text-white sm:pt-24">
        <section className="site-shell pb-20 pt-4 sm:pb-24">
          <a
            href="/#work"
            className="mb-10 inline-flex min-h-11 items-center rounded-full border border-white/12 bg-white/[0.06] px-5 py-2 text-sm font-medium text-white/72 transition duration-300 hover:border-white/28 hover:bg-white hover:text-black sm:mb-12"
          >
            Back
          </a>
          <Reveal className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(320px,0.9fr)] lg:gap-16">
            <div>
              <p className="text-sm font-medium text-white/38">
                Work
              </p>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4">
                {works.map((work) => {
                  const isActive = activePreview.type === "work" && activePreview.slug === work.slug;
                  return (
                    <a
                      key={work.slug}
                      href={`/work/${work.slug}`}
                      onMouseEnter={() => setActivePreview({ type: "work", slug: work.slug })}
                      onFocus={() => setActivePreview({ type: "work", slug: work.slug })}
                      className={`group flex min-h-11 items-center justify-between gap-5 rounded-sm text-[clamp(1.05rem,3.2vw,1.45rem)] font-semibold leading-tight tracking-normal transition duration-300 ${
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      }`}
                    >
                      <span className="min-w-0 flex-1 truncate">{t(work.title, language)}</span>
                      <span className="flex shrink-0 items-center gap-3 text-xs text-white/34 transition duration-300 group-hover:text-white/56">
                        <span>{work.year}</span>
                        <span className={`text-lg text-white transition duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                          →
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            <div className="pt-1">
              <p className="text-sm font-medium text-white/34">
                Research
              </p>
              <div className="mt-6 grid gap-3 sm:mt-8 sm:gap-4">
                {sortedResearch.map((item) => {
                  const isActive = activePreview.type === "research" && activePreview.slug === item.slug;
                  return (
                    <a
                      key={item.slug}
                      href={`/research/${item.slug}`}
                      onMouseEnter={() => setActivePreview({ type: "research", slug: item.slug })}
                      onFocus={() => setActivePreview({ type: "research", slug: item.slug })}
                      className={`group flex min-h-11 items-start justify-between gap-5 rounded-sm text-[clamp(1.05rem,3.2vw,1.45rem)] font-semibold leading-tight transition duration-300 ${
                        isActive ? "text-white" : "text-white/70 hover:text-white"
                      }`}
                    >
                      <span className="min-w-0 flex-1 overflow-hidden [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:2]">
                        {t(item.title, language)}
                      </span>
                      <span className="flex shrink-0 items-center gap-3 text-xs text-white/34 transition duration-300 group-hover:text-white/56">
                        <span>{item.year}</span>
                        <span className={`text-lg text-white transition duration-300 ${isActive ? "opacity-100" : "opacity-0 group-hover:opacity-100"}`}>
                          →
                        </span>
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>

            {activeWork || activeResearch ? (
              <aside className="pt-1">
                <p className="text-sm font-medium text-white/34">
                  Preview
                </p>
                <a href={previewHref} className="group mt-6 block sm:mt-8">
                  <div className="overflow-hidden rounded-[22px] bg-white/[0.06]">
                    {previewImage ? (
                      <img
                        src={previewImage}
                        alt={previewTitle}
                        className="aspect-[4/3] w-full object-cover opacity-88 transition duration-500 group-hover:scale-[1.025] group-hover:opacity-100"
                      />
                    ) : (
                      <div className="aspect-[4/3] bg-white/[0.08]" />
                    )}
                  </div>
                  <div className="mt-5 flex flex-wrap items-center gap-2 text-xs text-white/42 sm:mt-7 sm:gap-3 sm:text-sm">
                    {previewMeta.map((item, index) => (
                      <span key={`${item}-${index}`} className="contents">
                        {index > 0 ? <span className="h-1 w-1 rounded-full bg-white/24" /> : null}
                        <span>{item}</span>
                      </span>
                    ))}
                  </div>
                  <h2 className="mt-4 text-2xl font-semibold leading-[1.06] tracking-normal text-white sm:text-3xl sm:leading-[1.04]">
                    {previewTitle}
                  </h2>
                  <p className="mt-4 overflow-hidden text-base font-light leading-relaxed text-white/58 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:4] sm:mt-5 sm:text-lg">
                    {previewDescription}
                  </p>
                  <span className="mt-7 inline-flex text-sm font-semibold text-white/72 transition duration-300 group-hover:text-white">
                    {activeResearch
                      ? language === "zh" ? "打开研究" : "Open research"
                      : language === "zh" ? "打开项目" : "Open project"} →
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
