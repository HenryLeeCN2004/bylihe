"use client";

import { useEffect, useRef, useState } from "react";

type VideoBlockProps = {
  title: string;
  coverImage?: string;
  coverVideo?: string;
  youtubeUrl?: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  controls?: boolean;
  priority?: boolean;
  dark?: boolean;
};

export default function VideoBlock({
  title,
  coverImage,
  coverVideo,
  youtubeUrl,
  className = "",
  autoPlay = false, // 视频自动播放设置：首页建议只给第一个卡片 true，避免同时播放太多大视频
  loop = true, // 视频循环设置：改为 false 可关闭 loop
  controls = false, // 视频控制条设置：详情页大视频建议 true，首页封面建议 false
  priority = false,
  dark = false
}: VideoBlockProps) {
  const blockRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const autoPausedRef = useRef(false);
  const [videoFailed, setVideoFailed] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);

  useEffect(() => {
    setVideoFailed(false);
    if (!coverVideo || !coverVideo.startsWith("/")) return;

    fetch(coverVideo, { method: "HEAD" })
      .then((response) => {
        if (!response.ok) setVideoFailed(true);
      })
      .catch(() => setVideoFailed(true));
  }, [coverVideo]);

  useEffect(() => {
    setImageFailed(false);
    if (!coverImage || !coverImage.startsWith("/")) return;

    fetch(coverImage, { method: "HEAD" })
      .then((response) => {
        if (!response.ok) setImageFailed(true);
      })
      .catch(() => setImageFailed(true));
  }, [coverImage]);

  const showVideo = Boolean(coverVideo && !videoFailed);
  const showImage = Boolean(coverImage && !imageFailed);
  const youtubeEmbedUrl = getYouTubeEmbedUrl(youtubeUrl);

  useEffect(() => {
    const block = blockRef.current;
    if (!block || (!showVideo && !youtubeEmbedUrl)) return;

    const sendYouTubeCommand = (func: "pauseVideo" | "playVideo") => {
      iframeRef.current?.contentWindow?.postMessage(
        JSON.stringify({ event: "command", func, args: [] }),
        "*"
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        const isVisible = entry.isIntersecting && entry.intersectionRatio > 0.08; // 播放/暂停阈值：越大越早触发
        const video = videoRef.current;

        if (isVisible) {
          if (video && (autoPausedRef.current || autoPlay)) {
            video.play().catch(() => undefined); // 划回视频区域自动恢复播放；浏览器阻止时静默处理
          }
          if (youtubeEmbedUrl) sendYouTubeCommand("playVideo");
          autoPausedRef.current = false;
          return;
        }

        if (video && !video.paused) {
          autoPausedRef.current = true;
          video.pause(); // 滚出视频区域自动暂停
        }
        if (youtubeEmbedUrl) sendYouTubeCommand("pauseVideo");
      },
      { threshold: [0, 0.08, 0.2] }
    );

    observer.observe(block);
    return () => observer.disconnect();
  }, [autoPlay, showVideo, youtubeEmbedUrl]);

  return (
    <div ref={blockRef} className={`media-mask relative isolate h-full min-h-[180px] sm:min-h-[320px] ${className}`}>
      {youtubeEmbedUrl ? (
        <iframe
          ref={iframeRef}
          className="h-full w-full"
          src={youtubeEmbedUrl}
          title={`${title} video`}
          allow="autoplay; accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading={priority ? "eager" : "lazy"}
        />
      ) : showVideo ? (
        <video
          ref={videoRef}
          className="h-full w-full object-cover"
          src={coverVideo}
          poster={coverImage}
          muted
          playsInline
          loop={loop}
          controls={controls}
          autoPlay={autoPlay}
          preload={priority ? "auto" : "metadata"}
          onError={() => setVideoFailed(true)}
          aria-label={`${title} video preview`}
        />
      ) : showImage ? (
        <img
          className="h-full w-full object-cover"
          src={coverImage}
          alt={`${title} cover`}
          loading={priority ? "eager" : "lazy"}
          onLoad={(event) => {
            if (event.currentTarget.naturalWidth === 0) setImageFailed(true);
          }}
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div
          className={`placeholder-visual h-full w-full ${dark ? "brightness-75" : ""}`}
          aria-label={`${title} placeholder visual`}
        />
      )}
      <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-gradient-to-b from-white/12 via-transparent to-black/10" />
    </div>
  );
}

function getYouTubeEmbedUrl(url?: string) {
  if (!url) return null;

  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "");
    let videoId = "";

    if (host === "youtu.be") {
      videoId = parsed.pathname.slice(1);
    } else if (host.endsWith("youtube.com")) {
      if (parsed.pathname.startsWith("/embed/")) {
        videoId = parsed.pathname.split("/embed/")[1] ?? "";
      } else if (parsed.pathname.startsWith("/shorts/")) {
        videoId = parsed.pathname.split("/shorts/")[1] ?? "";
      } else {
        videoId = parsed.searchParams.get("v") ?? "";
      }
    }

    const cleanId = videoId.split(/[?&/]/)[0];
    if (!cleanId) return null;

    const origin = typeof window === "undefined" ? "" : `&origin=${encodeURIComponent(window.location.origin)}`;
    return `https://www.youtube.com/embed/${cleanId}?rel=0&modestbranding=1&enablejsapi=1${origin}`;
  } catch {
    return null;
  }
}
