"use client";

import { useEffect } from "react";

export default function SmoothScroll() {
  useEffect(() => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const updateProgress = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? window.scrollY / scrollable : 0;
      document.documentElement.style.setProperty("--scroll-progress", progress.toString());
      document.documentElement.style.setProperty("--hero-parallax", `${window.scrollY * -0.055}px`); // Hero 滚动视差强度：调 -0.055 改位移幅度
    };

    updateProgress();
    window.addEventListener("scroll", updateProgress, { passive: true });

    const onAnchorClick = (event: MouseEvent) => {
      if (reduceMotion) return; // 是否关闭动效：系统 reduce motion 开启时不做平滑滚动增强
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest("a[href^='#']") as HTMLAnchorElement | null;
      if (!anchor) return;
      const id = anchor.getAttribute("href");
      if (!id || id.length <= 1) return;
      const section = document.querySelector(id);
      if (!section) return;
      event.preventDefault();
      section.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    document.addEventListener("click", onAnchorClick);

    return () => {
      window.removeEventListener("scroll", updateProgress);
      document.removeEventListener("click", onAnchorClick);
    };
  }, []);

  return <div className="scroll-progress" aria-hidden="true" />;
}
