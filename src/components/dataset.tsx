"use client";

import { DatasetTypes } from "@/types";
import Link from "next/link";
import React, { useRef, useState } from "react";

type DatasetProps = {
  dataset: DatasetTypes;
};

const Dataset = ({ dataset }: DatasetProps) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const isExternal = dataset.link.startsWith("http");

  const handlePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    void video.play();
    setIsPlaying(true);
  };

  return (
    <div
      id={dataset.anchor}
      className="w-full p-5 rounded border tracking-wide space-y-4 scroll-mt-4"
    >
      <Link
        href={dataset.link}
        {...(isExternal && { target: "_blank", rel: "noopener noreferrer" })}
        className="block text-lg leading-snug text-blue-600 dark:text-blue-400 hover:underline"
      >
        {dataset.title}
      </Link>

      <p className="leading-relaxed">{dataset.description}</p>

      {dataset.video && (
        <div className="relative w-full aspect-video overflow-hidden rounded border bg-black">
          <video
            ref={videoRef}
            className="absolute inset-0 h-full w-full object-contain"
            controls={isPlaying}
            playsInline
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onEnded={() => setIsPlaying(false)}
          >
            <source src={dataset.video} type="video/mp4" />
            Your browser does not support the video tag.
          </video>

          {!isPlaying && (
            <button
              type="button"
              onClick={handlePlay}
              aria-label="Play video"
              className="absolute inset-0 z-10 flex items-center justify-center bg-black/35 transition-colors hover:bg-black/45"
            >
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-white/90 text-black shadow-lg transition-transform hover:scale-105 md:h-20 md:w-20">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="ml-1 h-8 w-8 md:h-10 md:w-10"
                  aria-hidden="true"
                >
                  <path d="M8 5.14v13.72L19 12 8 5.14z" />
                </svg>
              </span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};

export default Dataset;
