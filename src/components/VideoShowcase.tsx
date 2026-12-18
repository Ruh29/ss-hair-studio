"use client";

import React, { useState } from "react";
import Image from "next/image";
import { Play, Pause, Film, Instagram, Youtube, Sparkles } from "lucide-react";
import { STUDIO_INFO } from "@/data/studioData";

interface DemoReel {
  id: string;
  tag: string;
  title: string;
  subtitle: string;
  image: string;
  duration: string;
}

const DEMO_REELS: DemoReel[] = [
  {
    id: "mens-reel",
    tag: "Hair Artist · Demo Reel",
    title: "Straight Hair & Skin Fade",
    subtitle: "Clean taper transformation in studio lighting",
    image: "/images/mens-after.jpg",
    duration: "0:18",
  },
  {
    id: "bridal-reel",
    tag: "Bridal Artist · Demo Reel",
    title: "Royal Bridal & Saree Draping",
    subtitle: "HD glow, floral bun & traditional jewellery",
    image: "/images/bridal-after.jpg",
    duration: "0:24",
  },
];

export default function VideoShowcase() {
  const [playingIds, setPlayingIds] = useState<Record<string, boolean>>({
    "mens-reel": true,
    "bridal-reel": true,
  });

  const togglePlay = (id: string) => {
    setPlayingIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="reels"
      className="border-t border-[#12312b]/10 bg-[#faf7f2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12312b]/20 bg-white px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#12312b]">
              <Film className="h-3.5 w-3.5 text-[#b88c3a]" />
              <span>Studio Reels &amp; Video Showcase</span>
            </div>
            <h2 className="font-serif-editorial mt-3 text-4xl font-bold text-[#12312b] sm:text-5xl">
              Watch Our{" "}
              <span className="champagne-text italic">Transformations</span>
            </h2>
            <p className="mt-3 text-sm text-[#4b5954] sm:text-base">
              Featuring your live studio YouTube Short alongside interactive
              reel slots ready for your latest Instagram videos.
            </p>
          </div>

          <a
            href={STUDIO_INFO.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#12312b] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#19423a] sm:w-auto"
          >
            <Instagram className="h-4 w-4 text-[#dfc07c]" />
            <span>More Reels on Instagram</span>
          </a>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {/* Card 1: Real Embedded YouTube Short from @ss_hair_studio27 */}
          <div className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#12312b]/15 bg-white shadow-sm">
            <div className="relative aspect-[9/14] w-full bg-[#12312b]">
              <iframe
                title="SS Hair Studio Featured YouTube Short"
                src="https://www.youtube.com/embed/FUwcvBXB4Co?rel=0"
                className="h-full w-full border-0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                loading="lazy"
              />
            </div>
            <div className="flex items-center justify-between gap-3 p-4">
              <div>
                <p className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-widest text-[#9b7024]">
                  <Youtube className="h-3.5 w-3.5" />
                  <span>Featured Studio Short</span>
                </p>
                <p className="font-serif-editorial mt-0.5 text-xl font-bold text-[#12312b]">
                  Live Studio Reel
                </p>
              </div>
              <a
                href={STUDIO_INFO.youtubeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-[#12312b]/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#12312b] hover:border-[#12312b]"
              >
                YouTube
              </a>
            </div>
          </div>

          {/* Cards 2 & 3: Interactive Animated Demo Reel Previews */}
          {DEMO_REELS.map((reel) => {
            const isPlaying = Boolean(playingIds[reel.id]);
            return (
              <div
                key={reel.id}
                className="flex flex-col overflow-hidden rounded-3xl border-2 border-[#12312b]/15 bg-white shadow-sm"
              >
                <div className="relative aspect-[9/14] w-full overflow-hidden bg-[#12312b]">
                  <Image
                    src={reel.image}
                    alt={reel.title}
                    fill
                    className={`object-cover transition-transform duration-[9000ms] ease-in-out ${
                      isPlaying ? "scale-110" : "scale-100"
                    }`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d221d]/90 via-transparent to-[#0d221d]/30" />

                  <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-black/55 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#f5e3b8] backdrop-blur-sm">
                      <Sparkles className="h-3 w-3" />
                      <span>{reel.tag}</span>
                    </span>
                    <span className="rounded-full bg-black/55 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-sm">
                      {reel.duration}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => togglePlay(reel.id)}
                    aria-label={isPlaying ? `Pause ${reel.title}` : `Play ${reel.title}`}
                    className="absolute left-1/2 top-1/2 flex h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white/80 bg-[#12312b]/85 text-[#dfc07c] shadow-xl backdrop-blur-sm transition hover:scale-105"
                  >
                    {isPlaying ? (
                      <Pause className="h-6 w-6" />
                    ) : (
                      <Play className="ml-0.5 h-6 w-6" />
                    )}
                  </button>

                  <div className="absolute bottom-4 left-4 right-4 text-white">
                    <p className="font-serif-editorial text-2xl font-bold leading-tight">
                      {reel.title}
                    </p>
                    <p className="mt-1 text-xs text-white/80">{reel.subtitle}</p>
                    <div className="mt-3 h-1 w-full overflow-hidden rounded-full bg-white/25">
                      <div
                        className={`h-full rounded-full bg-[#dfc07c] transition-all duration-1000 ${
                          isPlaying ? "w-3/4" : "w-1/3"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-3 p-4">
                  <p className="text-xs font-medium text-[#4b5954]">
                    Custom reel slot — swap with your client video anytime
                  </p>
                  <button
                    type="button"
                    onClick={() => togglePlay(reel.id)}
                    className="shrink-0 rounded-full border border-[#12312b]/25 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#12312b] hover:border-[#12312b]"
                  >
                    {isPlaying ? "Pause" : "Play"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
