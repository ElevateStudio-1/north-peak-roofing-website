"use client";

import { HERO } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

interface HeroBackgroundProps {
  prefersReducedMotion: boolean;
  className?: string;
  image?: string;
  alt?: string;
  video?: string;
}

export function HeroBackground({
  prefersReducedMotion,
  className,
  image = HERO.backgroundImage,
  alt = HERO.backgroundAlt,
  video = HERO.backgroundVideo,
}: HeroBackgroundProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoActive, setVideoActive] = useState(false);
  const [videoFailed, setVideoFailed] = useState(false);

  const shouldUseVideo =
    !prefersReducedMotion && Boolean(video) && !videoFailed;

  useEffect(() => {
    if (!shouldUseVideo) return;

    const videoEl = videoRef.current;
    if (!videoEl) return;

    const playVideo = async () => {
      try {
        await videoEl.play();
        setVideoActive(true);
      } catch {
        setVideoFailed(true);
      }
    };

    void playVideo();
  }, [shouldUseVideo]);

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      <Image
        src={image}
        alt={alt}
        fill
        priority
        sizes="100vw"
        className={cn(
          "object-cover object-[center_25%] transition-opacity duration-1000",
          videoActive ? "opacity-0" : "opacity-100",
        )}
        quality={85}
      />

      {shouldUseVideo && (
        <video
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster={image}
          aria-hidden
          onCanPlay={() => setVideoActive(true)}
          onError={() => setVideoFailed(true)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover object-[center_25%] transition-opacity duration-1000",
            videoActive ? "opacity-100" : "opacity-0",
          )}
        >
          <source src={video} type="video/mp4" />
        </video>
      )}
    </div>
  );
}
