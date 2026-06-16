"use client";

import Link from "next/link";
import { useState } from "react";
import Footer from "@/components/Footer";
import Header from "@/components/Header";
import Hero from "@/components/Hero";
import { useLanguage } from "@/components/LanguageProvider";
import ResearchCard from "@/components/ResearchCard";
import Reveal from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import { siteCopy, t } from "@/app/data/site";
import { works } from "@/app/data/works";
import { selectedResearch } from "@/app/data/research";

export default function Home() {
  const { language } = useLanguage();
  const [showProfileEgg, setShowProfileEgg] = useState(false);
  const aboutBody = t(siteCopy.home.aboutBody, language);
  const aboutName = "Henry Lee / 李赫";
  const aboutRest = aboutBody.startsWith(aboutName) ? aboutBody.slice(aboutName.length) : aboutBody;

  return (
    <>
      <Header />
      <main>
        <Hero />

        <section id="work" className="site-shell scroll-mt-16 pb-20 pt-10 sm:pb-32 sm:pt-16">
          <Reveal className="mb-10 flex flex-col gap-6 sm:mb-14 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-4xl">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/42 sm:text-sm sm:tracking-[0.24em]">
                {t(siteCopy.home.selectedWorks, language)}
              </p>
              <h2 className="mt-5 text-[clamp(2.1rem,10.4vw,6.2rem)] font-semibold leading-[1] tracking-normal text-black sm:mt-6 sm:leading-[0.96]">
                {t(siteCopy.home.selectedHeading, language)}
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex min-h-11 w-fit items-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-black/72 transition duration-300 hover:border-black hover:bg-black hover:text-white"
            >
              {t(siteCopy.home.allWorks, language)}
            </Link>
          </Reveal>

          <div className="grid gap-7 sm:gap-8 lg:grid-cols-2 lg:gap-10">
            {works.map((work, index) => (
              <Reveal key={work.slug} delay={index * 120} as="article" className="h-full">
                <WorkCard work={work} index={index} />
              </Reveal>
            ))}
          </div>
        </section>

        <section id="research" className="site-shell scroll-mt-16 pb-24 sm:pb-36">
          <Reveal className="mb-10 max-w-5xl">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-black/42 sm:text-sm sm:tracking-[0.24em]">
              {t(siteCopy.home.selectedResearch, language)}
            </p>
            <h2 className="mt-5 text-[clamp(2.05rem,10vw,5.6rem)] font-semibold leading-[1.02] tracking-normal text-black sm:mt-6 sm:leading-[0.98]">
              {t(siteCopy.home.researchHeading, language)}
            </h2>
          </Reveal>
          <div>
            {selectedResearch.map((item, index) => (
              <Reveal key={item.slug} delay={index * 90}>
                <ResearchCard item={item} index={index} />
              </Reveal>
            ))}
          </div>
        </section>

        <section className="dark-band py-20 sm:py-40">
          <div className="site-shell">
            <Reveal className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
              <div className="sticky top-28">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-white/42">
                  {t(siteCopy.home.practice, language)}
                </p>
              </div>
              <div className="space-y-10">
                {siteCopy.home.practiceLines.map((line, index) => (
                  <Reveal key={line.en} delay={index * 110}>
                    <p className="text-[clamp(1.55rem,8vw,4.45rem)] font-light leading-[1.12] tracking-normal text-white sm:leading-[1.04]">
                      {t(line, language)}
                    </p>
                  </Reveal>
                ))}
              </div>
            </Reveal>
          </div>
        </section>

        <section id="about" className="site-shell relative scroll-mt-20 overflow-visible py-20 sm:py-40">
          <Reveal className="relative z-10 max-w-5xl">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/42">
              {t(siteCopy.home.about, language)}
            </p>
            <p className="mt-7 text-[clamp(1.55rem,8vw,4.85rem)] font-light leading-[1.14] tracking-normal text-black sm:mt-8 sm:leading-[1.06]">
              {aboutBody.startsWith(aboutName) ? (
                <>
                  <button
                    type="button"
                    aria-pressed={showProfileEgg}
                    onClick={() => setShowProfileEgg((visible) => !visible)}
                    className="cursor-pointer rounded-[0.12em] text-left text-black transition-colors duration-500 hover:text-black/62 focus:outline-none focus-visible:ring-2 focus-visible:ring-black/20"
                    style={{ font: "inherit", letterSpacing: "inherit" }}
                  >
                    {aboutName}
                  </button>
                  {aboutRest}
                </>
              ) : (
                aboutBody
              )}
            </p>
          </Reveal>

          <button
            type="button"
            aria-label="Hide profile photo"
            onClick={() => setShowProfileEgg(false)}
            className={`pointer-events-none absolute bottom-0 right-3 z-20 hidden w-[min(43vw,610px)] origin-bottom-left transition-[opacity,transform,filter] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:block lg:right-[-4.6rem] ${
              showProfileEgg
                ? "pointer-events-auto translate-x-0 translate-y-0 opacity-100 blur-0"
                : "translate-x-8 translate-y-6 opacity-0 blur-sm"
            }`} // 彩蛋照片动画：bottom 控制贴底线，right/w 控制位置和大小，duration 控制淡入速度
          >
            <img
              src="/images/profile/henry-lee.png"
              alt=""
              className="h-auto w-full select-none drop-shadow-[0_28px_70px_rgba(0,0,0,0.16)]" // 新版 henry.png 不裁切：需要缩放只改外层 w-[min(...)]
              draggable={false}
            />
          </button>
        </section>
      </main>
      <Footer />
    </>
  );
}
