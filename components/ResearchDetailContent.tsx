"use client";

import Reveal from "@/components/Reveal";
import { useLanguage } from "@/components/LanguageProvider";
import type { ResearchItem } from "@/app/data/research";
import { t } from "@/app/data/site";

export default function ResearchDetailContent({ item }: { item: ResearchItem }) {
  const { language } = useLanguage();
  const heroImage = item.heroImage;
  const status =
    item.status === "published"
      ? language === "zh"
        ? "已发表"
        : "Published"
      : language === "zh"
        ? "审核中"
        : "Under review";

  return (
    <>
      <main className="min-h-screen pb-24 pt-16 sm:pt-20">
        <section className="site-shell pb-12">
          <a
            href="/#research"
            className="inline-flex rounded-full border border-black/10 bg-white px-4 py-2 text-sm font-medium text-black/62 transition hover:border-black hover:bg-black hover:text-white"
          >
            {language === "zh" ? "返回" : "Back"}
          </a>

          <Reveal className="mt-14 max-w-5xl">
            <div className="flex flex-wrap items-center gap-3 text-sm text-black/48">
              <span className="font-medium uppercase tracking-[0.22em]">{item.venue}</span>
              <span>{item.year}</span>
              <span className="rounded-full border border-black/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em]">
                {status}
              </span>
            </div>
            <h1 className="mt-7 max-w-5xl text-[clamp(1.95rem,3.45vw,3.65rem)] font-semibold leading-[1.04] tracking-normal text-black">
              {t(item.title, language)}
            </h1>
          </Reveal>
        </section>

        <section className="site-shell pb-20">
          <Reveal>
            <div
              className="w-full overflow-hidden rounded-[var(--card-radius)] bg-white"
              style={{ aspectRatio: "8737 / 2674" }}
            >
              {heroImage ? (
                <img
                  src={heroImage}
                  alt={`${t(item.title, language)} research visual`}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-end justify-between bg-[linear-gradient(135deg,#f8f8f8_0%,#ececef_48%,#fbfbfb_100%)] p-8 text-black/36">
                  <span className="text-xs font-medium uppercase tracking-[0.24em]">
                    {language === "zh" ? "研究视觉占位" : "Research visual pending"}
                  </span>
                  <span className="text-xs uppercase tracking-[0.22em]">{item.venue}</span>
                </div>
              )}
            </div>
          </Reveal>
        </section>

        <section className="site-shell grid gap-12 lg:grid-cols-[0.55fr_1.45fr]">
          <Reveal>
            <div className="sticky top-28 space-y-7 text-sm text-black/52">
              <div>
                <p className="font-medium uppercase tracking-[0.22em] text-black/38">
                  {language === "zh" ? "作者" : "Authors"}
                </p>
                <p className="mt-2 whitespace-pre-line leading-relaxed">{item.authors}</p>
              </div>
              <div>
                <p className="font-medium uppercase tracking-[0.22em] text-black/38">
                  {language === "zh" ? "角色" : "Role"}
                </p>
                <p className="mt-2 leading-relaxed">{t(item.role, language)}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {item.tags.map((tag) => (
                  <span key={tag.en} className="rounded-full bg-black/[0.055] px-3 py-1 text-[11px] uppercase tracking-[0.14em]">
                    {t(tag, language)}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="space-y-14">
            <Reveal>
              <section>
                <h2 className="text-sm font-medium uppercase tracking-[0.24em] text-black/38">Abstract</h2>
                <p className="mt-6 text-[clamp(1.25rem,1.9vw,2rem)] font-light leading-relaxed text-black/72">
                  {t(item.abstract, language)}
                </p>
              </section>
            </Reveal>

            <Reveal>
              <h2 className="text-sm font-medium uppercase tracking-[0.24em] text-black/38">
                {language === "zh" ? "研究贡献" : "Contributions"}
              </h2>
              <div className="mt-7 space-y-5">
                {item.contributions.map((contribution, index) => (
                  <p key={contribution.en} className="border-t border-black/[0.08] pt-5 text-2xl font-light leading-snug text-black/72">
                    <span className="mr-5 text-sm font-medium text-black/34">{String(index + 1).padStart(2, "0")}</span>
                    {t(contribution, language)}
                  </p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={120}>
              <section className="border-t border-black/[0.08] pt-8">
                <p className="text-sm font-medium uppercase tracking-[0.24em] text-black/38">
                  {language === "zh" ? "资料" : "Materials"}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  {item.pdf ? (
                    <a href={item.pdf} target="_blank" rel="noreferrer" className="rounded-full border border-black/[0.08] bg-black/[0.035] px-5 py-3 text-sm font-medium text-black/64 transition hover:border-black hover:bg-black hover:text-white active:bg-black active:text-white">
                      {language === "zh" ? "打开论文 PDF" : "Open Paper PDF"}
                    </a>
                  ) : null}
                  {item.poster ? (
                    <a href={item.poster} target="_blank" rel="noreferrer" className="rounded-full border border-black/[0.08] bg-black/[0.035] px-5 py-3 text-sm font-medium text-black/64 transition hover:border-black hover:bg-black hover:text-white active:bg-black active:text-white">
                      {language === "zh" ? "查看 Poster" : "View Poster"}
                    </a>
                  ) : null}
                </div>
              </section>
            </Reveal>
          </div>
        </section>
      </main>
    </>
  );
}
