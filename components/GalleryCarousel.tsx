"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { Ref } from "react";
import type { GalleryItem } from "@/app/data/works";
import type { Language } from "@/app/data/site";
import { t } from "@/app/data/site";

type GalleryCarouselProps = {
  images: GalleryItem[];
  title: string;
  language: Language;
};

type GalleryDirection = "prev" | "next";

function GalleryImage({
  item,
  alt,
  onClick
}: {
  item: GalleryItem;
  alt: string;
  onClick: () => void;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={onClick}
      className="group block w-full rounded-[var(--media-radius)] p-2 text-left outline-none transition duration-500 hover:scale-[1.018] sm:p-5"
      aria-label={alt}
    >
      <div className="media-mask aspect-square min-h-0 rounded-[var(--media-radius)] bg-black/[0.035] shadow-[0_10px_32px_rgba(0,0,0,0.07)] transition duration-500 group-hover:shadow-[0_16px_42px_rgba(0,0,0,0.11)] group-focus-visible:ring-2 group-focus-visible:ring-black/20">
        {failed ? (
          <div className="placeholder-visual h-full w-full" aria-label={`${alt} placeholder visual`} />
        ) : (
          <img
            className="h-full w-full object-cover" // 图片本身不放大；hover 放大作用在整张卡片按钮上
            src={item.image}
            alt={alt}
            loading="lazy"
            onError={() => setFailed(true)}
          />
        )}
      </div>
    </button>
  );
}

function GalleryTrack({
  images,
  title,
  trackRef,
  onOpen,
  className = ""
}: {
  images: GalleryItem[];
  title: string;
  trackRef?: Ref<HTMLDivElement>;
  onOpen: (index: number) => void;
  className?: string;
}) {
  return (
    <div
      ref={trackRef}
      className={`no-scrollbar -mx-4 grid auto-cols-[88%] grid-flow-col gap-4 overflow-x-auto scroll-smooth px-4 py-7 sm:-mx-8 sm:auto-cols-[100%] sm:gap-5 sm:px-8 sm:py-10 md:mx-0 md:auto-cols-[calc((100%_-_40px)/3)] md:px-0 lg:-mx-8 lg:px-8 ${className}`}
    >
      {images.map((item, index) => (
        <div key={item.image} data-gallery-item>
          <GalleryImage
            item={item}
            alt={`${title} gallery ${index + 1}`}
            onClick={() => onOpen(index)}
          />
        </div>
      ))}
    </div>
  );
}

function GalleryDetailCard({
  item,
  index,
  total,
  title,
  language,
  onClose,
  className = "",
  showClose = true
}: {
  item: GalleryItem;
  index: number;
  total: number;
  title: string;
  language: Language;
  onClose: () => void;
  className?: string;
  showClose?: boolean;
}) {
  return (
    <article
      className={`grid overflow-hidden rounded-[var(--media-radius)] bg-white shadow-[0_20px_58px_rgba(0,0,0,0.12)] sm:shadow-[0_26px_72px_rgba(0,0,0,0.13)] lg:grid-cols-[1.05fr_0.95fr] ${className}`}
      aria-label={`${title} gallery detail`}
    >
      {showClose ? (
        <button
          type="button"
          onClick={onClose}
          className="absolute right-3 top-3 z-20 flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black/62 shadow-[0_10px_26px_rgba(0,0,0,0.08)] transition duration-300 hover:border-black hover:bg-black hover:text-white sm:right-5 sm:top-5"
          aria-label={language === "zh" ? "关闭图集详情" : "Close gallery detail"}
        >
          <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" aria-hidden="true">
            <path
              d="M6 6L18 18M18 6L6 18"
              fill="none"
              stroke="currentColor"
              strokeLinecap="round"
              strokeWidth="2.4"
            />
          </svg>
        </button>
      ) : null}

      <div className="flex items-start bg-white p-4 sm:p-8 lg:p-10">
        <div className="gallery-detail-media w-full overflow-hidden rounded-[var(--media-radius)] bg-white">
          <img
            src={item.image}
            alt={t(item.title, language)}
            className="h-full w-full object-cover"
          />
        </div>
      </div>

      <div className="flex flex-col justify-center bg-white px-5 pb-7 pt-2 sm:p-10 lg:p-12">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-black/38 sm:text-sm sm:tracking-[0.22em]">
          {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
        </p>
        <h3 className="mt-4 max-w-xl text-[clamp(1.55rem,7vw,3.75rem)] font-semibold leading-[1.04] tracking-normal text-black sm:mt-5 sm:leading-[1]">
          {t(item.title, language)}
        </h3>
        <p className="mt-5 max-w-xl text-base font-light leading-relaxed text-black/64 sm:mt-7 sm:text-xl">
          {t(item.description, language)}
        </p>
      </div>
    </article>
  );
}

export default function GalleryCarousel({ images, title, language }: GalleryCarouselProps) {
  const galleryRef = useRef<HTMLDivElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const closeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const trackScrollLeftRef = useRef(0);
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [isClosing, setIsClosing] = useState(false);
  const showControls = images.length > 1; // 左右按钮显示条件：这里控制是否开启图集切换
  const activeItem = activeIndex === null ? null : images[activeIndex];
  const sizerIndex = images.reduce((largestIndex, item, index) => {
    const currentLength = `${t(item.title, language)} ${t(item.description, language)}`.length;
    const largestItem = images[largestIndex];
    const largestLength = `${t(largestItem.title, language)} ${t(largestItem.description, language)}`.length;
    return currentLength > largestLength ? index : largestIndex;
  }, 0);
  const sizerItem = images[sizerIndex];

  useEffect(() => {
    return () => {
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
      }
    };
  }, []);

  useLayoutEffect(() => {
    if (!isClosing || !trackRef.current) return;
    trackRef.current.scrollLeft = trackScrollLeftRef.current;
  }, [isClosing]);

  useLayoutEffect(() => {
    if (activeIndex !== null || !trackRef.current) return;
    trackRef.current.scrollLeft = trackScrollLeftRef.current;
  }, [activeIndex]);

  const scrollGallery = (direction: "prev" | "next") => {
    const track = trackRef.current;
    if (!track) return;
    const firstItem = track.querySelector<HTMLElement>("[data-gallery-item]");
    const itemWidth = firstItem?.offsetWidth ?? track.clientWidth;
    const gap = 20; // 轮播间距：这里和 gap-5 对应，想更宽/更窄可一起调整
    track.scrollBy({
      left: direction === "next" ? itemWidth + gap : -(itemWidth + gap),
      behavior: "smooth"
    });
  };

  const closeLightbox = () => {
    if (activeIndex === null || isClosing) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) {
      setIsClosing(false);
      setActiveIndex(null);
      return;
    }

    setIsClosing(true);

    closeTimerRef.current = setTimeout(() => {
      setIsClosing(false);
      setActiveIndex(null);
      closeTimerRef.current = null;
    }, 520); // 退出动画时间：原地淡出速度，想更慢可调大
  };

  const openGallery = (index: number) => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    trackScrollLeftRef.current = trackRef.current?.scrollLeft ?? trackScrollLeftRef.current;
    setIsClosing(false);
    setActiveIndex(index);
  };

  const switchActiveCard = (direction: GalleryDirection) => {
    if (activeIndex === null) return;
    const nextIndex =
      direction === "next"
        ? (activeIndex + 1) % images.length
        : (activeIndex - 1 + images.length) % images.length;

    setIsClosing(false);
    setActiveIndex(nextIndex);
  };
  const handleGalleryNavigation = (direction: "prev" | "next") => {
    if (activeIndex === null) {
      scrollGallery(direction);
      return;
    }

    switchActiveCard(direction);
  };

  if (images.length === 0) {
    return null;
  }

  return (
    <div ref={galleryRef} className="gallery-shell relative mt-8 sm:mt-10">
      {showControls ? (
        <div className="absolute -top-12 right-0 z-10 flex gap-2 sm:-top-14">
          <button
            type="button"
            onClick={() => handleGalleryNavigation("prev")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black/62 shadow-[0_10px_26px_rgba(0,0,0,0.08)] transition duration-300 hover:border-black hover:bg-black hover:text-white"
            aria-label="Previous gallery image"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M15 18L9 12L15 6"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.8"
              />
            </svg>
          </button>
          <button
            type="button"
            onClick={() => handleGalleryNavigation("next")}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-black/10 bg-white text-black/62 shadow-[0_10px_26px_rgba(0,0,0,0.08)] transition duration-300 hover:border-black hover:bg-black hover:text-white"
            aria-label="Next gallery image"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24" aria-hidden="true">
              <path
                d="M9 6L15 12L9 18"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.8"
              />
            </svg>
          </button>
        </div>
      ) : null}

      <div className="gallery-stage relative grid">
        <GalleryTrack
          images={images}
          title={title}
          trackRef={trackRef}
          onOpen={openGallery}
          className={`[grid-area:1/1] ${activeItem ? "pointer-events-none" : ""}`}
        />
        <div aria-hidden="true" className="pointer-events-none invisible [grid-area:1/1]">
          <GalleryDetailCard
            item={sizerItem}
            index={sizerIndex}
            total={images.length}
            title={title}
            language={language}
            onClose={closeLightbox}
            showClose={false}
          />
        </div>
        {activeItem ? (
          <GalleryDetailCard
            key={activeItem.image}
            item={activeItem}
            index={activeIndex ?? 0}
            total={images.length}
            title={title}
            language={language}
            onClose={closeLightbox}
            className={`gallery-detail-current absolute inset-x-0 top-0 z-20 sm:h-full ${
              isClosing
                ? "motion-safe:animate-[galleryCardFadeOut_520ms_cubic-bezier(0.22,1,0.36,1)_both]"
                : "motion-safe:animate-[galleryCardFadeIn_520ms_cubic-bezier(0.22,1,0.36,1)_both]"
            }`}
          />
        ) : null}
      </div>
    </div>
  );
}
