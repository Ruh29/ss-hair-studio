"use client";

import React, { useMemo, useState } from "react";
import Image from "next/image";
import {
  Scissors,
  Sparkles,
  MapPin,
  Instagram,
  Youtube,
  Award,
  Check,
  Plus,
  Send,
  X,
  Menu,
  ExternalLink,
  Copy,
  Palette,
  Crown,
  UserCheck,
  ArrowRight,
} from "lucide-react";
import {
  STUDIO_INFO,
  STUDIO_SERVICES,
  SIGNATURE_LOOKS,
  PROFESSION_ROLES,
} from "@/data/studioData";
import BeforeAfterStudio from "@/components/BeforeAfterStudio";
import VideoShowcase from "@/components/VideoShowcase";

type LookFilter = "all" | "bridal" | "mens" | "occasion" | "hairstyling";
type ServiceFilter = "all" | "hair" | "makeup" | "bridal" | "mens";

export default function StudioExperience() {
  const [lookFilter, setLookFilter] = useState<LookFilter>("all");
  const [serviceFilter, setServiceFilter] = useState<ServiceFilter>("all");
  const [selectedServices, setSelectedServices] = useState<string[]>([]);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [clientName, setClientName] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [copied, setCopied] = useState(false);

  const filteredLooks = useMemo(() => {
    if (lookFilter === "all") return SIGNATURE_LOOKS;
    return SIGNATURE_LOOKS.filter((look) => look.category === lookFilter);
  }, [lookFilter]);

  const filteredServices = useMemo(() => {
    if (serviceFilter === "all") return STUDIO_SERVICES;
    return STUDIO_SERVICES.filter((s) => s.pillar === serviceFilter);
  }, [serviceFilter]);

  const selectedServiceObjects = useMemo(
    () => STUDIO_SERVICES.filter((s) => selectedServices.includes(s.id)),
    [selectedServices]
  );

  const toggleService = (id: string) => {
    setSelectedServices((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const buildDmMessage = () => {
    const lines = [
      `Hello ${STUDIO_INFO.name} (${STUDIO_INFO.artistName})!`,
      "I would like to book an appointment / makeover inquiry.",
    ];
    if (clientName.trim()) lines.push(`Name: ${clientName.trim()}`);
    if (eventDate.trim()) lines.push(`Preferred Date: ${eventDate.trim()}`);
    if (selectedServiceObjects.length > 0) {
      lines.push("Interested Services:");
      selectedServiceObjects.forEach((s) => lines.push(`• ${s.title}`));
    }
    return lines.join("\n");
  };

  const handleCopyBrief = async () => {
    try {
      await navigator.clipboard.writeText(buildDmMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#faf7f2] text-[#18231f]">
      {/* Sticky Header */}
      <header className="sticky top-0 z-40 border-b border-[#12312b]/10 bg-[#faf7f2]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:px-8">
          <a href="#" className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#12312b] text-[#dfc07c] shadow-sm sm:h-10 sm:w-10">
              <Scissors className="h-4 w-4 sm:h-5 sm:w-5" />
            </div>
            <div className="min-w-0">
              <p className="font-serif-editorial truncate text-base font-bold tracking-wide text-[#12312b] sm:text-xl">
                SS HAIR STUDIO
              </p>
              <p className="truncate text-[10px] font-medium uppercase tracking-[0.18em] text-[#6d6250] sm:tracking-[0.22em]">
                By Vipin Shreewas · Barwani
              </p>
            </div>
          </a>

          <nav className="hidden items-center gap-6 whitespace-nowrap text-sm font-medium text-[#3c4a45] lg:flex xl:gap-7">
            <a href="#artist" className="transition hover:text-[#12312b]">
              The Artist
            </a>
            <a
              href="#transformations"
              className="transition hover:text-[#12312b]"
            >
              Before &amp; After
            </a>
            <a href="#services" className="transition hover:text-[#12312b]">
              Services
            </a>
            <a href="#portfolio" className="transition hover:text-[#12312b]">
              Signature Looks
            </a>
            <a href="#reels" className="transition hover:text-[#12312b]">
              Reels
            </a>
            <a href="#location" className="transition hover:text-[#12312b]">
              Studio
            </a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => setBookingOpen(true)}
              className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap rounded-full bg-[#12312b] px-3.5 py-2 text-xs font-bold uppercase tracking-wider text-[#faf7f2] shadow-sm transition hover:bg-[#19423a] sm:min-h-[44px] sm:gap-2 sm:px-5 sm:py-2.5"
            >
              <Instagram className="h-4 w-4 shrink-0 text-[#dfc07c]" />
              <span>Book DM</span>
              {selectedServices.length > 0 && (
                <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-[#dfc07c] px-1.5 text-[11px] font-bold text-[#12312b]">
                  {selectedServices.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle Menu"
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#12312b]/20 text-[#12312b] lg:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-5 w-5" />
              ) : (
                <Menu className="h-5 w-5" />
              )}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="border-t border-[#12312b]/10 bg-[#faf7f2] px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-3 text-sm font-medium text-[#2c3833]">
              <a
                href="#artist"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                The Artist
              </a>
              <a
                href="#transformations"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Before &amp; After
              </a>
              <a
                href="#services"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Services
              </a>
              <a
                href="#portfolio"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Signature Looks
              </a>
              <a
                href="#reels"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Studio Reels
              </a>
              <a
                href="#location"
                onClick={() => setMobileMenuOpen(false)}
                className="py-1.5"
              >
                Studio &amp; Location
              </a>
            </div>
          </div>
        )}
      </header>

      {/* Editorial Hero */}
      <section className="relative overflow-hidden py-14 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#12312b]/20 bg-white px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#12312b]">
                <Sparkles className="h-3.5 w-3.5 text-[#b88c3a]" />
                <span>Barwani · The Dream Unisex Salon</span>
              </div>

              <h1 className="font-serif-editorial mt-5 text-5xl font-bold leading-[1.04] text-[#12312b] sm:text-6xl lg:text-7xl">
                Hair, Makeup &amp;{" "}
                <span className="champagne-text italic">Bridal Studio</span>
              </h1>

              {/* Clear Profession Badges */}
              <div className="mt-5 flex flex-wrap gap-2">
                {[
                  { label: "Hair Artist", icon: Scissors },
                  { label: "Makeup Artist", icon: Palette },
                  { label: "Bridal Artist", icon: Crown },
                  { label: "Men's Grooming", icon: UserCheck },
                ].map(({ label, icon: Icon }) => (
                  <span
                    key={label}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#12312b]/15 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#12312b] shadow-xs"
                  >
                    <Icon className="h-3.5 w-3.5 text-[#b88c3a]" />
                    <span>{label}</span>
                  </span>
                ))}
              </div>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#4b5954] sm:text-lg">
                By{" "}
                <span className="font-semibold text-[#12312b]">
                  {STUDIO_INFO.artistName}
                </span>{" "}
                ({STUDIO_INFO.artistHandle}). Everything in one place — from
                men&apos;s haircuts &amp; skin fades to party makeup, saree
                draping, and royal bridal makeovers in Barwani.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
                <button
                  type="button"
                  onClick={() => setBookingOpen(true)}
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2.5 rounded-full bg-[#12312b] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#faf7f2] shadow-lg transition hover:bg-[#19423a] sm:w-auto"
                >
                  <Send className="h-4 w-4 text-[#dfc07c]" />
                  <span>Book Appointment</span>
                </button>

                <a
                  href="#portfolio"
                  className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full border border-[#12312b]/30 bg-white px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-[#12312b] transition hover:border-[#12312b] sm:w-auto"
                >
                  <span>Explore Signature Looks</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border-4 border-white bg-[#12312b] shadow-[0_24px_70px_rgba(18,49,43,0.16)]">
                <Image
                  src="/images/studio-hero.jpg"
                  alt="SS Hair Studio & The Dream Unisex Salon interior in Barwani"
                  fill
                  priority
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0f2520]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dfc07c]">
                      {STUDIO_INFO.academyName}
                    </p>
                    <p className="font-serif-editorial text-2xl font-bold">
                      Rajghat Road, Barwani
                    </p>
                  </div>
                  <a
                    href={STUDIO_INFO.youtubeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-white/15 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/25"
                  >
                    <Youtube className="h-4 w-4 text-[#dfc07c]" />
                    <span>Watch Reel</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Strip */}
          <div className="mt-14 grid grid-cols-2 gap-4 rounded-2xl border border-[#12312b]/10 bg-white p-6 shadow-sm sm:grid-cols-4">
            {STUDIO_INFO.stats.map((stat) => (
              <div key={stat.label} className="text-center sm:text-left">
                <p className="font-serif-editorial text-2xl font-bold text-[#12312b] sm:text-3xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs font-medium text-[#5f6f69]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Vipin Shreewas Does — Simple & Informative Profession Overview */}
      <section
        id="professions"
        className="border-t border-[#12312b]/10 bg-white py-14 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7024]">
              Complete Expertise Under One Roof
            </p>
            <h2 className="font-serif-editorial mt-2 text-3xl font-bold text-[#12312b] sm:text-4xl">
              What We Do at{" "}
              <span className="champagne-text italic">SS Hair Studio</span>
            </h2>
            <p className="mt-2 text-sm text-[#4b5954] sm:text-base">
              Tap any specialty below to jump directly to its services.
            </p>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {PROFESSION_ROLES.map((role) => (
              <a
                key={role.id}
                href="#services"
                onClick={() => setServiceFilter(role.id)}
                className="group flex flex-col justify-between rounded-2xl border border-[#12312b]/12 bg-[#faf7f2] p-5 transition hover:border-[#12312b] hover:bg-white hover:shadow-md"
              >
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[#9b7024]">
                    {role.badge}
                  </span>
                  <h3 className="font-serif-editorial mt-2 text-2xl font-bold text-[#12312b]">
                    {role.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4b5954]">
                    {role.summary}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.examples.map((ex) => (
                      <span
                        key={ex}
                        className="rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-[#12312b] ring-1 ring-[#12312b]/10"
                      >
                        {ex}
                      </span>
                    ))}
                  </div>
                </div>

                <span className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#12312b] group-hover:text-[#9b7024]">
                  <span>See Services</span>
                  <ArrowRight className="h-3.5 w-3.5 transition group-hover:translate-x-0.5" />
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* Meet The Artist Section */}
      <section id="artist" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative mx-auto aspect-[3/4] w-full max-w-sm overflow-hidden rounded-3xl border-4 border-white bg-[#12312b] shadow-[0_24px_60px_rgba(18,49,43,0.16)]">
                <Image
                  src="/images/artist-portrait.jpg"
                  alt="Vipin Shreewas - Professional Hair Artist and Makeup Artist"
                  fill
                  className="object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7024]">
                Meet The Founder &amp; Lead Artist
              </p>
              <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#12312b] sm:text-5xl">
                Artist {STUDIO_INFO.artistName}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#4b5954]">
                Trained at{" "}
                <span className="font-semibold text-[#12312b]">
                  Kamna Joshi International School of Beauty
                </span>
                , Vipin Shreewas blends modern men&apos;s hair artistry with
                intricate Indian bridal makeup and traditional draping — all
                under one roof at{" "}
                <span className="font-semibold text-[#12312b]">
                  {STUDIO_INFO.academyName}
                </span>
                .
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#12312b]/12 bg-white p-5">
                  <Scissors className="h-6 w-6 text-[#b88c3a]" />
                  <h3 className="font-serif-editorial mt-3 text-xl font-bold text-[#12312b]">
                    Men&apos;s Hair &amp; Grooming
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4b5954]">
                    Known for viral straight-hair cuts, clean skin fades, and
                    mess-to-art confidence makeovers.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#12312b]/12 bg-white p-5">
                  <Award className="h-6 w-6 text-[#b88c3a]" />
                  <h3 className="font-serif-editorial mt-3 text-xl font-bold text-[#12312b]">
                    Bridal MUA &amp; Draping
                  </h3>
                  <p className="mt-1.5 text-sm text-[#4b5954]">
                    Specialist in Rajasthani, Marathi, Bengali, and 80s retro
                    bridal looks with floral gajra styling.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Before & After */}
      <BeforeAfterStudio
        selectedServices={selectedServices}
        onToggleService={toggleService}
      />

      {/* Studio Reels & Video Showcase */}
      <VideoShowcase />

      {/* Services Showcase */}
      <section id="services" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7024]">
                Simple &amp; Clear Menu
              </p>
              <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#12312b] sm:text-5xl">
                Studio <span className="champagne-text italic">Services</span>
              </h2>
              <p className="mt-3 text-sm text-[#4b5954] sm:text-base">
                Filter by specialty and tap any service to add it to your
                Instagram DM booking request.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Services" },
                { key: "hair", label: "Hair Artist" },
                { key: "makeup", label: "Makeup Artist" },
                { key: "bridal", label: "Bridal Artist" },
                { key: "mens", label: "Men's Grooming" },
              ].map((tab) => {
                const active = serviceFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setServiceFilter(tab.key as ServiceFilter)}
                    className={`min-h-[40px] whitespace-nowrap rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      active
                        ? "bg-[#12312b] text-[#faf7f2] shadow-sm"
                        : "border border-[#12312b]/25 bg-white text-[#12312b] hover:border-[#12312b]"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
            {filteredServices.map((service) => {
              const isSelected = selectedServices.includes(service.id);
              const pillarLabel =
                service.pillar === "hair"
                  ? "Hair Artist"
                  : service.pillar === "makeup"
                  ? "Makeup Artist"
                  : service.pillar === "bridal"
                  ? "Bridal Artist"
                  : "Men's Grooming";
              return (
                <div
                  key={service.id}
                  className={`flex flex-col justify-between rounded-2xl border p-6 transition ${
                    isSelected
                      ? "border-[#12312b] bg-white shadow-[0_12px_35px_rgba(18,49,43,0.12)]"
                      : "border-[#12312b]/12 bg-white hover:border-[#12312b]/35"
                  }`}
                >
                  <div>
                    <span className="inline-block rounded-full bg-[#f3ede2] px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#12312b]">
                      {pillarLabel}
                    </span>
                    <h3 className="font-serif-editorial mt-3 text-2xl font-bold text-[#12312b]">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4b5954]">
                      {service.description}
                    </p>

                    <ul className="mt-4 space-y-1.5">
                      {service.highlights.map((hl) => (
                        <li
                          key={hl}
                          className="flex items-center gap-2 text-xs font-medium text-[#2c3833]"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-[#b88c3a]" />
                          <span>{hl}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleService(service.id)}
                    className={`mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2.5 text-xs font-bold uppercase tracking-wider transition ${
                      isSelected
                        ? "bg-[#12312b] text-[#f5e3b8]"
                        : "border border-[#12312b]/30 text-[#12312b] hover:bg-[#12312b] hover:text-white"
                    }`}
                  >
                    {isSelected ? (
                      <>
                        <Check className="h-3.5 w-3.5" />
                        <span>Added to Inquiry</span>
                      </>
                    ) : (
                      <>
                        <Plus className="h-3.5 w-3.5" />
                        <span>Select Service</span>
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filterable Signature Looks Portfolio */}
      <section
        id="portfolio"
        className="emerald-gradient py-16 text-[#faf7f2] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#dfc07c]">
                Curated From @ss_hair_studio27
              </p>
              <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-white sm:text-5xl">
                Signature <span className="text-[#dfc07c] italic">Looks</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {[
                { key: "all", label: "All Looks" },
                { key: "bridal", label: "Bridal & Royal" },
                { key: "mens", label: "Men's Grooming" },
                { key: "occasion", label: "Party & Glow" },
                { key: "hairstyling", label: "Hairstyling" },
              ].map((tab) => {
                const active = lookFilter === tab.key;
                return (
                  <button
                    key={tab.key}
                    type="button"
                    onClick={() => setLookFilter(tab.key as LookFilter)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                      active
                        ? "bg-[#dfc07c] text-[#102a24]"
                        : "border border-white/20 bg-white/5 text-white/85 hover:border-[#dfc07c]/60"
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {filteredLooks.map((look) => (
              <div
                key={look.id}
                className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm transition hover:border-[#dfc07c]/50"
              >
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#dfc07c]">
                  {look.subtitle}
                </p>
                <h3 className="font-serif-editorial mt-2 text-2xl font-bold text-white">
                  {look.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-white/75">
                  {look.caption}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {look.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-medium text-[#f5e3b8]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Studio Location & Social Links */}
      <section id="location" className="py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#9b7024]">
                Visit Our Studio
              </p>
              <h2 className="font-serif-editorial mt-2 text-4xl font-bold text-[#12312b] sm:text-5xl">
                Barwani&apos;s Unisex{" "}
                <span className="champagne-text italic">Grooming Atelier</span>
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#4b5954] sm:text-base">
                Located on Rajghat Road in Vrindavan Colony, Barwani. DM us on
                Instagram for bridal bookings, groom packages, or everyday
                haircuts.
              </p>

              <div className="mt-7 space-y-4">
                <div className="flex items-start gap-4 rounded-2xl border border-[#12312b]/12 bg-white p-5">
                  <MapPin className="mt-0.5 h-6 w-6 shrink-0 text-[#b88c3a]" />
                  <div>
                    <h3 className="text-xs font-bold uppercase tracking-wider text-[#12312b]">
                      Studio Address
                    </h3>
                    <p className="mt-1 text-sm font-semibold text-[#18231f]">
                      {STUDIO_INFO.address.salon}
                    </p>
                    <p className="text-sm text-[#4b5954]">
                      {STUDIO_INFO.address.street}, {STUDIO_INFO.address.city}
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#12312b] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#19423a]"
                >
                  <Instagram className="h-4 w-4 text-[#dfc07c]" />
                  <span>{STUDIO_INFO.handle}</span>
                </a>

                <a
                  href={STUDIO_INFO.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#12312b]/30 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#12312b] transition hover:border-[#12312b]"
                >
                  <MapPin className="h-4 w-4 text-[#b88c3a]" />
                  <span>Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>

                <a
                  href={STUDIO_INFO.youtubeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-[#12312b]/30 bg-white px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#12312b] transition hover:border-[#12312b]"
                >
                  <Youtube className="h-4 w-4 text-[#b88c3a]" />
                  <span>YouTube Shorts</span>
                </a>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border-4 border-white bg-white shadow-md">
              <iframe
                title="SS Hair Studio - Rajghat Road, Vrindavan Colony, Barwani"
                src="https://www.google.com/maps?q=Rajghat+Road+Vrindavan+Colony+Barwani+Madhya+Pradesh&output=embed"
                className="h-full min-h-[360px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#12312b]/10 bg-[#12312b] py-10 text-[#faf7f2]">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <div>
            <p className="font-serif-editorial text-xl font-bold tracking-wider text-[#dfc07c]">
              SS HAIR STUDIO
            </p>
            <p className="mt-1 text-xs text-white/70">
              {STUDIO_INFO.tagline} · Artist {STUDIO_INFO.artistName}
            </p>
          </div>
          <p className="text-xs text-white/70">
            Rajghat Road, Vrindavan Colony · Barwani, Madhya Pradesh
          </p>
        </div>
      </footer>

      {/* Booking Modal */}
      {bookingOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-3xl border border-[#12312b]/15 bg-[#faf7f2] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[#12312b]/10 pb-4">
              <div>
                <h3 className="font-serif-editorial text-2xl font-bold text-[#12312b]">
                  Book With {STUDIO_INFO.artistName}
                </h3>
                <p className="text-xs text-[#5f6f69]">
                  Send your inquiry directly via Instagram DM ({STUDIO_INFO.handle})
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingOpen(false)}
                aria-label="Close booking modal"
                className="rounded-full border border-[#12312b]/20 p-2 text-[#12312b]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {selectedServiceObjects.length > 0 && (
                <div className="space-y-1.5 rounded-2xl border border-[#12312b]/15 bg-white p-4">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#9b7024]">
                    Selected Services
                  </p>
                  {selectedServiceObjects.map((s) => (
                    <div
                      key={s.id}
                      className="flex items-center justify-between text-sm"
                    >
                      <span className="font-medium text-[#12312b]">
                        {s.title}
                      </span>
                      <button
                        type="button"
                        onClick={() => toggleService(s.id)}
                        className="text-xs text-[#6d6250] hover:text-red-600"
                      >
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}

              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#3c4a45]">
                    Your Name
                  </label>
                  <input
                    type="text"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    placeholder="e.g. Riya / Anubhav"
                    className="w-full rounded-xl border border-[#12312b]/20 bg-white px-3.5 py-2.5 text-sm text-[#12312b] focus:border-[#12312b] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold uppercase tracking-wider text-[#3c4a45]">
                    Event / Visit Date
                  </label>
                  <input
                    type="text"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    placeholder="e.g. 25 Dec · 4 PM"
                    className="w-full rounded-xl border border-[#12312b]/20 bg-white px-3.5 py-2.5 text-sm text-[#12312b] focus:border-[#12312b] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex flex-col gap-2.5 pt-2 sm:flex-row">
                <a
                  href={STUDIO_INFO.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={handleCopyBrief}
                  className="flex flex-1 items-center justify-center gap-2 rounded-full bg-[#12312b] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#19423a]"
                >
                  <Instagram className="h-4 w-4 text-[#dfc07c]" />
                  <span>Open Instagram DM</span>
                </a>

                <button
                  type="button"
                  onClick={handleCopyBrief}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#12312b]/30 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#12312b] hover:border-[#12312b]"
                >
                  <Copy className="h-4 w-4 text-[#b88c3a]" />
                  <span>{copied ? "Copied!" : "Copy Message"}</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
