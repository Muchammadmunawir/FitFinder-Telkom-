"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LANDING_GYMS, WEEKLY_TRAFFIC } from "./landing-data";

const TABS = ["Ringkasan", "Alat & Kapasitas", "Perbandingan"] as const;
type DashboardTab = (typeof TABS)[number];

const EQUIPMENT_PILLS = [
  "Squat Rack",
  "Olympic Barbell",
  "Dumbbell 40kg",
  "Smith Machine",
  "Cable Crossover",
  "Treadmill",
  "Leg Press",
  "Pull-up Rig",
];

// Deterministic dot-matrix occupancy grid (56% occupied across 48 slots)
const OCCUPANCY_DOTS = Array.from({ length: 48 }, (_, idx) => {
  if (idx < 14) return "bg-[#B8F552]";
  if (idx < 27) return "bg-[#F59E0B]";
  return "bg-[#2A2E28]";
});

export function DashboardPreview() {
  const [activeTab, setActiveTab] = useState<DashboardTab>("Ringkasan");
  const [hoveredDay, setHoveredDay] = useState<string>("Sab");

  const activeDayData =
    WEEKLY_TRAFFIC.find((d) => d.day === hoveredDay) ?? WEEKLY_TRAFFIC[5];
  const featuredGyms = LANDING_GYMS.slice(0, 2);

  return (
    <div className="mx-auto max-w-6xl rounded-2xl border border-[#242723] bg-[#121411] overflow-hidden">
      {/* Browser Top Chrome */}
      <div className="h-11 px-4 border-b border-[#222520] bg-[#161815] flex items-center justify-between gap-4">
        <div className="flex items-center gap-2" aria-hidden="true">
          <span className="h-3 w-3 rounded-full bg-[#EF4444]/85" />
          <span className="h-3 w-3 rounded-full bg-[#F59E0B]/85" />
          <span className="h-3 w-3 rounded-full bg-[#22C55E]/85" />
        </div>

        <div className="flex-1 max-w-sm mx-auto">
          <div className="h-7 px-3 rounded-md bg-[#0E100E] border border-[#242723] flex items-center justify-center gap-2 text-xs text-[#9CA399]">
            <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            <span className="truncate">app.fitfinder.telkom.ac.id</span>
          </div>
        </div>

        <div className="hidden sm:flex items-center gap-2 text-xs text-[#7C8379]">
          <span className="h-2 w-2 rounded-full bg-[#B8F552]" />
          <span>Data Kampus Live</span>
        </div>
      </div>

      {/* Inside App Frame */}
      <div className="p-4 sm:p-6 lg:p-7 bg-[#111310]">
        {/* App Header Row */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1E211D]">
          <div className="flex items-center gap-2.5">
            <span className="h-8 w-8 rounded-lg bg-[#B8F552] text-[#0B0C0B] inline-flex items-center justify-center">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" strokeLinecap="round" />
              </svg>
            </span>
            <div>
              <p className="text-sm font-semibold text-[#F4F5F3] leading-tight">FitFinder Console</p>
              <p className="text-xs text-[#7C8379]">Kawasan Telkom University</p>
            </div>
          </div>

          {/* Segmented App Tabs */}
          <div className="inline-flex items-center p-1 rounded-full bg-[#181B17] border border-[#242723]" role="tablist" aria-label="Tampilan dashboard">
            {TABS.map((tab) => {
              const selected = activeTab === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveTab(tab)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors ${
                    selected
                      ? "bg-[#F4F5F3] text-[#0B0C0B]"
                      : "text-[#9CA399] hover:text-[#F4F5F3]"
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>

          <div className="hidden lg:flex items-center gap-2">
            <span className="px-2.5 py-1 rounded-md bg-[#181B17] border border-[#242723] text-xs text-[#9CA399]">
              4 Area Aktif
            </span>
            <span className="h-8 w-8 rounded-full bg-[#242723] text-[#F4F5F3] text-xs font-semibold inline-flex items-center justify-center">
              TU
            </span>
          </div>
        </div>

        {/* App Body Grid */}
        <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-5">
          {/* Left Column (Sidebar / Actions / Live Capacity) */}
          <div className="lg:col-span-4 space-y-4">
            <div className="rounded-xl bg-[#161915] border border-[#242723] p-5">
              <h2 className="text-xl font-bold text-[#F4F5F3] leading-snug">
                Pantau Gym Sekitar Tel-U
              </h2>
              <p className="mt-1 text-xs text-[#9CA399]">
                Sukapura • Sukabirus • Ciganitri • Bojongsoang
              </p>

              <div className="mt-4 space-y-2">
                <Link
                  href="/auth/login-student"
                  className="w-full h-9 rounded-lg bg-[#B8F552] text-[#0B0C0B] text-xs font-semibold inline-flex items-center justify-center gap-1.5 hover:bg-[#C8F872] transition-colors"
                >
                  <span>+ Hitung Match Score</span>
                </Link>
                <Link
                  href="/auth/login-owner"
                  className="w-full h-9 rounded-lg bg-[#1D201B] border border-[#2A2E28] text-[#F4F5F3] text-xs font-medium inline-flex items-center justify-center hover:bg-[#232721] transition-colors"
                >
                  Kelola Gym Mitra
                </Link>
              </div>
            </div>

            {/* Gym Capacity Dot Matrix */}
            <div className="rounded-xl bg-[#161915] border border-[#242723] p-5">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <p className="text-sm font-semibold text-[#F4F5F3]">Kapasitas Rata-rata</p>
                  <p className="text-xs text-[#7C8379]">Sukapura &amp; Sukabirus</p>
                </div>
                <span className="text-xs font-semibold text-[#B8F552] tabular-nums">56% Terisi</span>
              </div>

              <div className="mt-4 grid grid-cols-12 gap-1.5" aria-hidden="true">
                {OCCUPANCY_DOTS.map((colorClass, idx) => (
                  <span key={idx} className={`h-2 w-2 rounded-full ${colorClass}`} />
                ))}
              </div>

              <div className="mt-4 pt-3 border-t border-[#222520] flex items-center justify-between text-xs text-[#9CA399]">
                <span>Jam Sepi: 07:00 – 14:00</span>
                <span className="text-[#F4F5F3] font-medium tabular-nums">27 / 48 slot</span>
              </div>
            </div>
          </div>

          {/* Right Column (KPIs + Bar Chart + Featured Gyms) */}
          <div className="lg:col-span-8 space-y-4">
            {/* Top Row: 4 KPIs + Weekly Traffic Chart */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* 2x2 KPI Grid */}
              <div className="md:col-span-5 grid grid-cols-2 gap-3">
                <div className="rounded-xl bg-[#161915] border border-[#242723] p-4">
                  <p className="text-xs text-[#9CA399]">Rata-rata Bulanan</p>
                  <p className="mt-2 text-xl font-bold text-[#F4F5F3] tabular-nums">Rp 125rb</p>
                  <p className="mt-1 text-[11px] font-medium text-[#B8F552]">-18% tarif mahasiswa</p>
                </div>
                <div className="rounded-xl bg-[#161915] border border-[#242723] p-4">
                  <p className="text-xs text-[#9CA399]">Gym Mitra</p>
                  <p className="mt-2 text-xl font-bold text-[#F4F5F3] tabular-nums">12</p>
                  <p className="mt-1 text-[11px] font-medium text-[#9CA399]">4 kawasan kampus</p>
                </div>
                <div className="rounded-xl bg-[#161915] border border-[#242723] p-4">
                  <p className="text-xs text-[#9CA399]">Pengguna Aktif</p>
                  <p className="mt-2 text-xl font-bold text-[#F4F5F3] tabular-nums">1.420</p>
                  <p className="mt-1 text-[11px] font-medium text-[#B8F552]">+14% semester ini</p>
                </div>
                <div className="rounded-xl bg-[#161915] border border-[#242723] p-4">
                  <p className="text-xs text-[#9CA399]">Total Squat Rack</p>
                  <p className="mt-2 text-xl font-bold text-[#F4F5F3] tabular-nums">24</p>
                  <p className="mt-1 text-[11px] font-medium text-[#F59E0B]">Terverifikasi owner</p>
                </div>
              </div>

              {/* Weekly Traffic Interactive Bar Chart */}
              <div className="md:col-span-7 rounded-xl bg-[#161915] border border-[#242723] p-4 flex flex-col justify-between">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <p className="text-sm font-semibold text-[#F4F5F3]">
                      {activeTab === "Perbandingan"
                        ? "Perbandingan Kunjungan Area"
                        : "Tren Pengunjung Mingguan"}
                    </p>
                    <p className="text-xs text-[#7C8379]">
                      Arahkan kursor ke batang untuk detail harian
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#1E211C] border border-[#2B2F29] px-2.5 py-1.5 text-right">
                    <p className="text-[11px] text-[#9CA399]">{activeDayData.day} • {activeDayData.capacity}% penuh</p>
                    <p className="text-xs font-bold text-[#B8F552] tabular-nums">
                      {activeDayData.visitors} mahasiswa
                    </p>
                  </div>
                </div>

                <div className="mt-5 h-32 flex items-end justify-between gap-2.5 pt-2">
                  {WEEKLY_TRAFFIC.map((item) => {
                    const isSelected = item.day === hoveredDay;
                    const heightPct = Math.round((item.visitors / 230) * 100);
                    return (
                      <button
                        key={item.day}
                        type="button"
                        onMouseEnter={() => setHoveredDay(item.day)}
                        onFocus={() => setHoveredDay(item.day)}
                        onClick={() => setHoveredDay(item.day)}
                        aria-label={`${item.day}: ${item.visitors} pengunjung (${item.capacity}% kapasitas)`}
                        className="flex-1 h-full flex flex-col items-center justify-end gap-1.5 group focus-visible:outline-2 focus-visible:outline-[#B8F552] rounded"
                      >
                        <div className="w-full flex-1 flex items-end">
                          <div
                            style={{
                              height: `${heightPct}%`,
                              backgroundColor: isSelected ? "#B8F552" : item.color,
                            }}
                            className={`w-full rounded-t-md transition-all duration-200 ${
                              isSelected ? "opacity-100" : "opacity-65 group-hover:opacity-90"
                            }`}
                          />
                        </div>
                        <span
                          className={`text-[11px] font-medium ${
                            isSelected ? "text-[#F4F5F3]" : "text-[#7C8379]"
                          }`}
                        >
                          {item.day}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Bottom Row: Featured Gyms + Equipment Tags */}
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              {/* Featured Gyms */}
              <div className="md:col-span-7 rounded-xl bg-[#161915] border border-[#242723] p-4">
                <div className="flex items-center justify-between mb-3">
                  <p className="text-sm font-semibold text-[#F4F5F3]">Rekomendasi Terdekat</p>
                  <a href="#explore-gyms" className="text-xs text-[#B8F552] hover:underline">
                    Lihat semua
                  </a>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {featuredGyms.map((gym) => (
                    <div
                      key={gym.id}
                      className="rounded-lg bg-[#1C1F1A] border border-[#262A24] p-3 flex flex-col justify-between gap-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="relative h-11 w-11 rounded-lg overflow-hidden shrink-0 bg-[#242723]">
                          <Image
                            src={gym.image}
                            alt={gym.name}
                            fill
                            sizes="44px"
                            className="object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs font-semibold text-[#F4F5F3] truncate">{gym.name}</p>
                          <p className="text-[11px] text-[#9CA399] truncate">{gym.distance}</p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[#F4F5F3] font-semibold tabular-nums">{gym.monthlyPrice}/bln</span>
                        <span className="px-2 py-0.5 rounded-full bg-[#B8F552]/15 text-[#B8F552] font-semibold tabular-nums">
                          {gym.match}% Match
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Equipment Filter Tags */}
              <div className="md:col-span-5 rounded-xl bg-[#161915] border border-[#242723] p-4">
                <p className="text-sm font-semibold text-[#F4F5F3] mb-3">Alat Paling Dicari</p>
                <div className="flex flex-wrap gap-1.5">
                  {EQUIPMENT_PILLS.map((pill, idx) => (
                    <span
                      key={pill}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-medium border ${
                        idx < 2
                          ? "bg-[#B8F552]/15 border-[#B8F552]/40 text-[#B8F552]"
                          : "bg-[#1C1F1A] border-[#262A24] text-[#C5CBC0]"
                      }`}
                    >
                      {pill}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
