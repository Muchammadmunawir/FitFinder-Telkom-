"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LANDING_GYMS } from "./landing-data";

const AREAS = ["Semua", "Sukapura", "Sukabirus", "Ciganitri", "Bojongsoang"] as const;
type AreaFilter = (typeof AREAS)[number];

export function ExploreGymsSection() {
  const [selectedArea, setSelectedArea] = useState<AreaFilter>("Semua");

  const filteredGyms =
    selectedArea === "Semua"
      ? LANDING_GYMS
      : LANDING_GYMS.filter((gym) => gym.area === selectedArea);

  return (
    <section id="explore-gyms" className="py-20 sm:py-24 border-t border-[#1C1F1A]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#F4F5F3]">
            Jelajahi Gym Sekitar Kampus
          </h2>
          <p className="mt-3 text-base text-[#9CA399]">
            Pilih kawasan tempat tinggalmu untuk melihat tarif harian, paket bulanan mahasiswa, dan jumlah rack yang tersedia.
          </p>
        </div>

        {/* Interactive Area Filter Pills */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2"
          role="tablist"
          aria-label="Filter kawasan gym"
        >
          {AREAS.map((area) => {
            const active = selectedArea === area;
            return (
              <button
                key={area}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedArea(area)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  active
                    ? "bg-[#B8F552] text-[#0B0C0B] font-semibold"
                    : "bg-[#141614] text-[#9CA399] border border-[#242723] hover:text-[#F4F5F3] hover:border-[#343932]"
                }`}
              >
                {area}
              </button>
            );
          })}
        </div>

        {/* 3-Column Gym Grid */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredGyms.map((gym) => (
            <article
              key={gym.id}
              className="group rounded-2xl bg-[#141614] border border-[#242723] hover:border-[#373D35] transition-colors overflow-hidden flex flex-col"
            >
              {/* Card Top: Split info + photo like reference "Find a Trainers" cards */}
              <div className="p-5 flex items-stretch justify-between gap-4">
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 rounded-md bg-[#1D201B] border border-[#2A2E28] text-[11px] font-medium text-[#C5CBC0]">
                        {gym.area}
                      </span>
                      {gym.highlight && (
                        <span className="px-2 py-0.5 rounded-md bg-[#B8F552]/15 text-[11px] font-semibold text-[#B8F552]">
                          {gym.highlight}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-2.5 text-lg font-bold text-[#F4F5F3] leading-snug">
                      {gym.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#9CA399] truncate">{gym.distance}</p>
                  </div>

                  {/* Stats Pair */}
                  <div className="mt-4 flex items-center gap-5">
                    <div>
                      <p className="text-base font-bold text-[#F4F5F3] tabular-nums">{gym.monthlyPrice}</p>
                      <p className="text-[11px] text-[#7C8379]">per bulan</p>
                    </div>
                    <div className="h-7 w-px bg-[#242723]" aria-hidden="true" />
                    <div>
                      <p className="text-base font-bold text-[#B8F552] tabular-nums">{gym.match}%</p>
                      <p className="text-[11px] text-[#7C8379]">match score</p>
                    </div>
                  </div>
                </div>

                {/* Right Photo Thumbnail */}
                <div className="relative w-28 sm:w-32 shrink-0 rounded-xl overflow-hidden bg-[#1D201B]">
                  <Image
                    src={gym.image}
                    alt={gym.name}
                    fill
                    sizes="128px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute top-2 right-2 px-1.5 py-0.5 rounded bg-[#0B0C0B]/80 backdrop-blur-sm text-[11px] font-semibold text-[#F4F5F3] tabular-nums">
                    ★ {gym.rating}
                  </div>
                </div>
              </div>

              {/* Card Bottom: Equipment Tags + Daily Price */}
              <div className="mt-auto px-5 py-3.5 border-t border-[#1F221D] bg-[#111310] flex items-center justify-between gap-3">
                <div className="flex flex-wrap gap-1.5">
                  {gym.tags.slice(0, 2).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-0.5 rounded-md bg-[#191C18] border border-[#262A24] text-[11px] text-[#A7AEA3]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <span className="shrink-0 text-xs font-medium text-[#9CA399] tabular-nums">
                  Harian {gym.dailyPrice}
                </span>
              </div>
            </article>
          ))}
        </div>

        {/* View More CTA */}
        <div className="mt-10 text-center">
          <Link
            href="/auth/login-student"
            className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#B8F552] text-[#0B0C0B] text-sm font-semibold hover:bg-[#C8F872] transition-colors"
          >
            <span>Buka Pencarian Lengkap</span>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M13 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
