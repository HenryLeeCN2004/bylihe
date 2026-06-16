"use client";

import Link from "next/link";
import GalleryCarousel from "@/components/GalleryCarousel";
import Reveal from "@/components/Reveal";
import VideoBlock from "@/components/VideoBlock";
import type { Work } from "@/app/data/works";
import { siteCopy, t } from "@/app/data/site";
import { useLanguage } from "./LanguageProvider";

export default function WorkDetailContent({ work }: { work: Work }) {
  const { language } = useLanguage();
  const title = t(work.title, language);

  return (
    <main className="min-h-screen">
      <section className="site-shell py-6 sm:py-12">
        <Link
          href="/#work"
          className="inline-flex min-h-11 items-center rounded-full border border-black/10 bg-white px-4 py-2 text-sm text-black/64 backdrop-blur-xl transition duration-300 hover:border-black hover:bg-black hover:text-white"
        >
          {t(siteCopy.detail.back, language)}
        </Link>
      </section>

      <section className="site-shell pb-12 pt-6 sm:pb-20 sm:pt-8">
        <Reveal>
          <div className="flex flex-wrap items-center gap-2 text-xs text-black/46 sm:gap-3 sm:text-sm">
            <span>{work.year}</span>
            <span className="h-1 w-1 rounded-full bg-black/24" />
            {work.category.map((tag) => (
              <span key={tag.en}>{t(tag, language)}</span>
            ))}
          </div>
        </Reveal>
        <Reveal delay={120}>
          <h1 className="mt-6 max-w-5xl text-[clamp(2.35rem,12vw,6.1rem)] font-semibold leading-[0.98] tracking-normal text-black sm:mt-7 sm:leading-[0.94]">
            {title}
          </h1>
        </Reveal>
        <Reveal delay={260}>
          <p className="mt-5 max-w-3xl text-[clamp(1.15rem,5.6vw,2.4rem)] font-light leading-[1.2] text-black/66 sm:mt-6 sm:leading-[1.12]">
            {t(work.subtitle, language)}
          </p>
        </Reveal>
        <Reveal delay={380} distance={18}>
          <div className="mt-9 aspect-[16/9] sm:mt-12">
            <VideoBlock
              title={title}
              coverImage={work.coverImage}
              priority
              className="min-h-0 shadow-[0_38px_120px_rgba(0,0,0,0.16)]"
            />
          </div>
        </Reveal>
      </section>

      <section className="site-shell grid gap-8 py-14 sm:py-20 lg:grid-cols-[0.72fr_1.28fr]">
        <div className="h-fit lg:sticky lg:top-24">
          <Reveal>
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/42">
              {t(siteCopy.detail.caseStudy, language)}
            </p>
          </Reveal>
        </div>
        <div className="space-y-10 sm:space-y-16">
          {[
            [siteCopy.detail.overview, work.overview],
            [siteCopy.detail.process, work.process],
            [siteCopy.detail.outcome, work.outcome]
          ].map(([sectionTitle, body], index) => (
            <Reveal key={sectionTitle.en} delay={index * 100}>
              <article className="border-t border-black/[0.08] pt-8">
                <h2 className="text-xl font-semibold tracking-normal text-black sm:text-2xl">
                  {t(sectionTitle, language)}
                </h2>
                <p className="mt-4 max-w-3xl text-lg font-light leading-relaxed text-black/64 sm:mt-5 sm:text-2xl">
                  {t(body, language)}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="pb-10 pt-16 sm:pt-24">
        <div className="site-shell">
          <Reveal>
            <h2 className="text-[clamp(2.2rem,11vw,5.45rem)] font-semibold leading-[1] tracking-normal sm:leading-[0.96]">
              {t(siteCopy.detail.gallery, language)}
            </h2>
          </Reveal>
          <Reveal delay={80}>
            <p className="mt-4 max-w-2xl text-base font-light leading-relaxed text-black/52 sm:mt-5 sm:text-xl">
              {t(siteCopy.detail.galleryHint, language)}
            </p>
          </Reveal>
          <Reveal delay={120}>
            <GalleryCarousel images={work.gallery} title={title} language={language} />
          </Reveal>
        </div>
      </section>

      <section className="dark-band py-20 sm:py-32">
        <div className="site-shell">
          <Reveal className="mb-10 max-w-3xl">
            <p className="text-sm font-medium uppercase tracking-[0.24em] text-white/42">
              {t(siteCopy.detail.videoSection, language)}
            </p>
            <h2 className="mt-5 text-[clamp(1.75rem,8.4vw,4.15rem)] font-semibold leading-[1.05] tracking-normal text-white sm:leading-[1]">
              {t(work.videoHeading ?? siteCopy.detail.videoHeading, language)}
            </h2>
            {work.video || work.youtubeVideo ? (
              <p className="mt-5 text-sm font-light tracking-[0.04em] text-white/48">
                {t(siteCopy.detail.videoSoundHint, language)}
              </p>
            ) : null}
          </Reveal>
          <Reveal delay={160}>
            <div className="aspect-[16/9]">
              <VideoBlock
                title={`${title} video`}
                coverImage={work.coverImage}
                coverVideo={work.video}
                youtubeUrl={work.youtubeVideo} // YouTube 视频链接：works.ts 里填 youtubeVideo 后会优先嵌入 YouTube
                autoPlay={!work.youtubeVideo} // 本地视频自动播放设置：这里改成 false 可关闭自动播放
                controls // 详情页底部视频控制条：删除这一行可隐藏播放/暂停控制
                priority
                dark
                className="min-h-0 shadow-[0_36px_120px_rgba(0,0,0,0.38)]"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}
