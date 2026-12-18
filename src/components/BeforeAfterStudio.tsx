"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { ArrowLeftRight, Sparkles, Check, Plus } from "lucide-react";

interface TransformationPair {
  id: string;
  tabLabel: string;
  title: string;
  quote: string;
  description: string;
  beforeImage: string;
  afterImage: string;
  serviceId: string;
  serviceLabel: string;
  highlights: string[];
}

const TRANSFORMATIONS: TransformationPair[] = [
  {
    id: "mens-cut",
    tabLabel: "Men's Hair Artistry",
    title: "Straight Hair & Precision Fade",
    quote: "Straight hair, steady confidence.",
    description:
      "Turning overgrown texture into a sleek, structured cut with clean taper edges and effortless volume.",
    beforeImage: "/images/mens-before.jpg",
    afterImage: "/images/mens-after.jpg",
    serviceId: "mens-hair-artistry",
    serviceLabel: "Men's Hair Artistry",
    highlights: ["Precision Haircut", "Skin Fade", "Volume Styling"],
  },
  {
    id: "bridal-makeover",
    tabLabel: "Royal Bridal Makeover",
    title: "Traditional at Heart, Flawless by Art",
    quote: "Creating timeless bridal looks, one brush stroke at a time.",
    description:
      "Complete bridal transformation featuring luminous soft-glow skin, bold winged liner, Banarasi draping, and floral bun styling.",
    beforeImage: "/images/bridal-before.jpg",
    afterImage: "/images/bridal-after.jpg",
    serviceId: "royal-bridal-makeovers",
    serviceLabel: "Royal Bridal Makeover",
    highlights: ["HD Bridal Glam", "Saree Draping", "Floral Bun"],
  },
];

interface BeforeAfterStudioProps {
  selectedServices: string[];
  onToggleService: (id: string) => void;
}

export default function BeforeAfterStudio({
  selectedServices,
  onToggleService,
}: BeforeAfterStudioProps) {
  const [activeTab, setActiveTab] = useState<string>(TRANSFORMATIONS[0].id);
  const [splitPct, setSplitPct] = useState<number>(50);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const draggingRef = useRef(false);

  const current =
    TRANSFORMATIONS.find((item) => item.id === activeTab) ?? TRANSFORMATIONS[0];
  const isAdded = selectedServices.includes(current.serviceId);

  const updatePosition = (clientX: number) => {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(5, Math.min(95, Math.round(pct))));
  };

  return (
    <section
      id="transformations"
      className="border-y border-[#12312b]/10 bg-[#f3ede2] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left Controls */}
          <div className="lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#12312b]/20 bg-white/80 px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#12312b]">
              <Sparkles className="h-3.5 w-3.5 text-[#b88c3a]" />
              <span>Interactive Before &amp; After</span>
            </div>

            <h2 className="font-serif-editorial mt-4 text-4xl font-bold text-[#12312b] sm:text-5xl">
              Transformation Looks,{" "}
              <span className="champagne-text italic">One Cut at a Time</span>
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-[#4b5954] sm:text-base">
              Drag the slider across the portrait to compare raw natural hair
              and skin against the finished studio look.
            </p>

            {/* Transformation Tabs */}
            <div className="mt-6 flex flex-wrap gap-2.5">
              {TRANSFORMATIONS.map((t) => {
                const active = t.id === current.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => {
                      setActiveTab(t.id);
                      setSplitPct(50);
                    }}
                    className={`min-h-[40px] whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition sm:px-5 sm:py-2.5 ${
                      active
                        ? "bg-[#12312b] text-[#faf7f2] shadow-md"
                        : "border border-[#12312b]/25 bg-white text-[#12312b] hover:border-[#12312b]"
                    }`}
                  >
                    {t.tabLabel}
                  </button>
                );
              })}
            </div>

            <div className="mt-6 rounded-2xl border border-[#12312b]/15 bg-white p-6 shadow-sm">
              <p className="text-xs font-semibold italic text-[#9b7024]">
                &ldquo;{current.quote}&rdquo;
              </p>
              <h3 className="font-serif-editorial mt-1.5 text-2xl font-bold text-[#12312b]">
                {current.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4b5954]">
                {current.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {current.highlights.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full bg-[#faf7f2] px-3 py-1 text-[11px] font-medium text-[#12312b] ring-1 ring-[#12312b]/15"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#12312b]/10 pt-4">
                <span className="text-xs font-semibold uppercase tracking-wider text-[#5f6f69]">
                  {current.serviceLabel}
                </span>

                <button
                  type="button"
                  onClick={() => onToggleService(current.serviceId)}
                  className={`inline-flex min-h-[40px] shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold uppercase tracking-wider transition ${
                    isAdded
                      ? "bg-[#12312b] text-[#f5e3b8]"
                      : "border border-[#12312b] text-[#12312b] hover:bg-[#12312b] hover:text-white"
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Selected</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" />
                      <span>Inquire Look</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Split Slider */}
          <div className="lg:col-span-7">
            <div
              ref={containerRef}
              onPointerDown={(e) => {
                draggingRef.current = true;
                (e.currentTarget as HTMLDivElement).setPointerCapture(
                  e.pointerId
                );
                updatePosition(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!draggingRef.current) return;
                updatePosition(e.clientX);
              }}
              onPointerUp={() => {
                draggingRef.current = false;
              }}
              onPointerCancel={() => {
                draggingRef.current = false;
              }}
              className="relative mx-auto aspect-[3/4] w-full max-w-md cursor-ew-resize select-none overflow-hidden rounded-3xl border-4 border-white bg-[#12312b] shadow-[0_24px_60px_rgba(18,49,43,0.18)] touch-none"
            >
              {/* After */}
              <Image
                src={current.afterImage}
                alt={`${current.title} - After`}
                fill
                className="pointer-events-none object-cover"
              />

              {/* Before */}
              <div
                className="pointer-events-none absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - splitPct}% 0 0)` }}
              >
                <Image
                  src={current.beforeImage}
                  alt={`${current.title} - Before`}
                  fill
                  className="object-cover"
                />
              </div>

              <span className="pointer-events-none absolute left-4 top-4 rounded-full bg-black/65 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-white backdrop-blur-sm">
                Before
              </span>
              <span className="pointer-events-none absolute right-4 top-4 rounded-full bg-[#12312b]/90 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#f5e3b8] backdrop-blur-sm">
                After
              </span>

              <div
                className="pointer-events-none absolute inset-y-0 w-0.5 bg-white shadow-[0_0_14px_rgba(0,0,0,0.5)]"
                style={{ left: `${splitPct}%` }}
              >
                <div className="absolute left-1/2 top-1/2 flex h-11 w-11 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white bg-[#12312b] text-[#f5e3b8] shadow-xl">
                  <ArrowLeftRight className="h-5 w-5" />
                </div>
              </div>

              <input
                type="range"
                min={5}
                max={95}
                value={splitPct}
                onChange={(e) => setSplitPct(Number(e.target.value))}
                aria-label="Slide to compare before and after look"
                className="sr-only"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
