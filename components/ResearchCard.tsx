"use client";

import Link from "next/link";
import { MouseEvent, useRef } from "react";
import { t } from "@/app/data/site";
import type { ResearchItem } from "@/app/data/research";
import { useLanguage } from "./LanguageProvider";

export default function ResearchCard({ item, index }: { item: ResearchItem; index: number }) {
  const cardRef = useRef<HTMLElement | null>(null);
  const { language } = useLanguage();
  const isPublished = item.status === "published";
  const publishedLabel = language === "zh" ? "已发表" : "Published";
  const visibleTags = item.tags.filter((tag) => !["Published", "Under Review"].includes(tag.en));

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const rotateY = ((x / rect.width) - 0.5) * 2.6; // Research 卡片 3D tilt 幅度：比 Work 更克制
    const rotateX = ((0.5 - y / rect.height)) * 1.8;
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
      className="group mb-6 [perspective:1200px] sm:mb-8"
    >
      <Link
        href={`/research/${item.slug}`}
        className="block rounded-[var(--card-radius)] outline-none transition duration-500 focus-visible:ring-2 focus-visible:ring-black/20"
      >
        <div className="relative grid min-h-[18rem] overflow-hidden rounded-[var(--card-radius)] bg-white p-6 shadow-[var(--shadow-strength)] transition duration-500 ease-out [--card-scale:1] group-hover:[--card-scale:var(--hover-scale)] group-hover:shadow-[0_34px_100px_rgba(0,0,0,0.18)] motion-safe:[transform:rotateX(var(--tilt-x,0deg))_rotateY(var(--tilt-y,0deg))_scale(var(--card-scale))] sm:min-h-[19rem] sm:p-10 lg:grid-cols-[0.42fr_1.58fr]">
          <div className="pointer-events-none absolute inset-0 z-10 opacity-0 transition duration-500 group-hover:opacity-100">
            <div className="absolute h-52 w-52 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/36 blur-3xl [left:var(--cursor-x,50%)] [top:var(--cursor-y,50%)]" />
          </div>
          <div className="mb-6 flex flex-row items-start justify-between gap-4 lg:mb-0 lg:flex-col">
            <div>
              <p className="text-sm font-medium text-black/64 transition duration-300 group-hover:text-black/82">{item.venue}</p>
              <p className="mt-1 text-sm text-black/42">{item.year}</p>
            </div>
            {isPublished ? (
              <p className="inline-flex w-fit shrink-0 rounded-full border border-black/10 px-3 py-1 text-[11px] uppercase tracking-[0.16em] text-black/48 lg:mt-auto">
                {publishedLabel}
              </p>
            ) : null}
          </div>

          <div className="flex flex-col">
            <div className="flex flex-wrap gap-2">
              {visibleTags.map((tag) => (
                <span key={tag.en} className="rounded-full bg-black/[0.045] px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.12em] text-black/46 transition duration-300 group-hover:text-black/66 sm:px-3 sm:text-[11px] sm:tracking-[0.14em]">
                  {t(tag, language)}
                </span>
              ))}
            </div>
            <h3 className="mt-5 overflow-hidden text-xl font-semibold leading-[1.08] tracking-normal text-black transition duration-300 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:5] group-hover:text-black/78 sm:text-3xl sm:leading-[1.04] sm:[-webkit-line-clamp:3]">
              {t(item.title, language)}
            </h3>
            <p className="mt-4 max-w-3xl overflow-hidden text-sm font-light leading-relaxed text-black/58 transition duration-300 [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] group-hover:text-black/70 sm:text-lg sm:[-webkit-line-clamp:2]">
              {t(item.abstract, language)}
            </p>
          </div>
        </div>
      </Link>
    </article>
  );
}
