import { siteCopy, t } from "@/app/data/site";
import { useLanguage } from "./LanguageProvider";

export default function Hero() {
  const { language } = useLanguage();

  return (
    <section className="relative flex min-h-[100svh] items-center overflow-hidden pb-10 pt-20 sm:pt-24">
      <div
        className="pointer-events-none absolute inset-0 -z-10 translate-y-[var(--hero-parallax,0px)]"
        aria-hidden="true"
      >
        <div className="absolute left-1/2 top-10 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-white/82 blur-3xl sm:h-[38rem] sm:w-[38rem]" />
        <div className="absolute left-[16%] top-[18%] h-64 w-64 rounded-full bg-black/[0.045] blur-[90px]" />
        <div className="absolute bottom-[8%] right-[10%] h-80 w-80 rounded-full bg-white/70 blur-[80px]" />
      </div>

      <div className="site-shell grid gap-10 py-16 sm:gap-16 sm:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
        <div>
          <p className="animate-[heroIn_760ms_cubic-bezier(0.22,1,0.36,1)_120ms_both] text-xs font-medium uppercase tracking-[0.2em] text-black/50 sm:text-sm sm:tracking-[0.24em]">
            {t(siteCopy.hero.kicker, language)}
          </p>
          <h1 className="mt-5 animate-[heroIn_900ms_cubic-bezier(0.22,1,0.36,1)_180ms_both] text-[clamp(3.65rem,19vw,10.8rem)] font-semibold leading-[0.9] tracking-normal text-black sm:mt-7">
            {t(siteCopy.hero.title, language).split("\n").map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </h1>
        </div>

        <div className="max-w-xl pb-2">
          <p className="animate-[heroIn_820ms_cubic-bezier(0.22,1,0.36,1)_420ms_both] text-lg font-light leading-relaxed text-black/74 sm:text-2xl">
            {t(siteCopy.hero.disciplines, language)}
          </p>
          <p className="mt-6 animate-[heroIn_820ms_cubic-bezier(0.22,1,0.36,1)_560ms_both] text-[clamp(1.35rem,7.4vw,3.6rem)] font-light leading-[1.12] tracking-normal text-black sm:mt-8 sm:leading-[1.08]">
            {t(siteCopy.hero.statement, language)}
          </p>
          <div className="mt-8 flex animate-[heroIn_820ms_cubic-bezier(0.22,1,0.36,1)_700ms_both] flex-col gap-3 sm:mt-10 sm:flex-row sm:items-center">
            <a
              href="#work"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-black/78 shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition duration-300 hover:border-black hover:bg-black hover:text-white hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
            >
              {t(siteCopy.hero.viewWork, language)}
            </a>
            <a
              href="#research"
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-black/10 bg-white px-5 py-3 text-sm font-medium text-black/78 shadow-[0_18px_50px_rgba(0,0,0,0.06)] transition duration-300 hover:border-black hover:bg-black hover:text-white hover:shadow-[0_18px_50px_rgba(0,0,0,0.18)]"
            >
              {t(siteCopy.hero.viewResearch, language)}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
