"use client";

import Link from "next/link";
import { MouseEvent, useRef } from "react";
import { t } from "@/app/data/site";
import type { Work } from "@/app/data/works";
import { useLanguage } from "./LanguageProvider";
import VideoBlock from "./VideoBlock";

type WorkCardProps = {
  work: Work;
  index: number;
};

export default function WorkCard({ work, index }: WorkCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);
  const { language } = useLanguage();
  const title = t(work.title, language);

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 3.2; // 3D tilt 幅度：数值越大倾斜越明显
    const rotateX = ((0.5 - y / rect.height)) * 2.4;
    cardRef.current.style.setProperty("--tilt-x", `${rotateX}deg`);
    cardRef.current.style.setProperty("--tilt-y", `${rotateY}deg`);
    cardRef.current.style.setProperty("--cursor-x", `${x}px`);
    cardRef.current.style.setProperty("--cursor-y", `${y}px`);
  };

  const resetTilt = () => {
    if (!cardRef.current) return;
    cardRef.current.style.setProperty("--tilt-x", "0deg");
    cardRef.current.style.setProperty("--tilt-y", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onMouseMove={handleMove}
      onMouseLeave={resetTilt}
      className="group relative h-full [perspective:1200px]"
    >
      <Link
        href={`/work/${work.slug}`}
        className="block h-full rounded-[var(--card-radius)] outline-none transition duration-500 focus-visible:ring-2 focus-visible:ring-black/20"
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[var(--card-radius)] bg-white p-3 shadow-[var(--shadow-strength)] transition duration-500 ease-out [--card-scale:1] group-hover:[--card-scale:var(--hover-scale)] group-hover:shadow-[0_34px_100px_rgba(0,0,0,0.18)] motion-safe:[transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))_scale(var(--card-scale))]">
          <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-500 group-hover:opacity-100">
            <div className="absolute h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/32 blur-3xl [left:var(--cursor-x,50%)] [top:var(--cursor-y,50%)]" />
          </div>
          <div className="aspect-[4/3] shrink-0 overflow-hidden rounded-[var(--media-radius)] bg-black/[0.03]">
            <VideoBlock
              title={title}
              coverImage={work.coverImage}
              coverVideo={work.coverVideo}
              autoPlay={index === 0} // 首页视频自动播放设置：只让第一个卡片自动播放，性能更稳
              priority={index === 0}
              className="work-card-media min-h-0 transition duration-700 group-hover:scale-[1.025]" // 图片 hover 放大比例：这里调 1.025；圆角跟随 --media-radius
            />
          </div>
          <div className="flex flex-1 flex-col space-y-5 px-5 pb-6 pt-7 sm:px-6 sm:pb-7">
            <div className="flex flex-wrap gap-2">
              {work.category.map((tag) => (
                <span
                  key={tag.en}
                  className="rounded-full bg-black/[0.055] px-3 py-1 text-[11px] font-medium uppercase tracking-[0.14em] text-black/48 transition duration-300 group-hover:text-black/68"
                >
                  {t(tag, language)}
                </span>
              ))}
            </div>
            <div>
              <h3 className="text-3xl font-semibold tracking-normal text-black transition duration-300 group-hover:text-black/86">
                {title}
              </h3>
              <p className="mt-2 text-base font-light text-black/54 transition duration-300 group-hover:text-black/70">
                {t(work.subtitle, language)}
              </p>
            </div>
            <p className="mt-auto max-w-xl text-base font-light leading-relaxed text-black/62">
              {t(work.description, language)}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
