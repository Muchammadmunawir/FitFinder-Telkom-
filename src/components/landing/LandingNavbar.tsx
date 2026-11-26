"use client";

import Link from "next/link";
import { useState } from "react";

export function LandingNavbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50">
      {/* Top announcement bar — matches reference lime strip */}
      <div className="bg-[#B8F552] text-[#0B0C0B] text-xs sm:text-sm font-medium">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4">
          <p className="truncate">
            Pembaruan Data Kampus: Cek ketersediaan alat &amp; tarif mahasiswa di 12+ gym sekitar Telkom University.
          </p>
          <Link
            href="/auth/login-student"
            className="shrink-0 inline-flex items-center gap-1 font-semibold underline-offset-4 hover:underline"
          >
            Jelajahi Sekarang
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M7 17L17 7M17 7H8M17 7V16" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </Link>
        </div>
      </div>

      {/* Main Navigation */}
      <nav
        aria-label="Navigasi Utama"
        className="bg-[#0B0C0B]/92 backdrop-blur-md border-b border-[#1E211D]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          {/* Brand */}
          <Link href="/" className="inline-flex items-center gap-2.5 group focus-visible:outline-2 focus-visible:outline-[#B8F552] rounded-lg">
            <span className="h-8 w-8 rounded-lg bg-[#B8F552] text-[#0B0C0B] inline-flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" aria-hidden="true">
                <path d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span className="text-base font-bold tracking-tight text-[#F4F5F3]">
              FitFinder<span className="text-[#B8F552]">.tel</span>
            </span>
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-[#A7AEA3]">
            <a href="#explore-gyms" className="hover:text-[#F4F5F3] transition-colors">
              Jelajah Gym
            </a>
            <a href="#features" className="hover:text-[#F4F5F3] transition-colors">
              Fitur
            </a>
            <a href="#categories" className="hover:text-[#F4F5F3] transition-colors">
              Kategori Alat
            </a>
            <a href="#testimonials" className="hover:text-[#F4F5F3] transition-colors">
              Testimoni
            </a>
            <Link href="/auth/login-owner" className="hover:text-[#F4F5F3] transition-colors">
              Portal Pemilik
            </Link>
          </div>

          {/* Auth Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <Link
              href="/auth/login-student"
              className="px-4 py-2 text-sm font-medium text-[#F4F5F3] border border-[#2A2E28] rounded-lg hover:bg-[#1A1D19] transition-colors"
            >
              Masuk
            </Link>
            <Link
              href="/auth/register-student"
              className="px-4 py-2 text-sm font-semibold bg-[#B8F552] text-[#0B0C0B] rounded-lg hover:bg-[#C8F872] transition-colors"
            >
              Daftar Gratis
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Tutup menu" : "Buka menu"}
            className="md:hidden h-10 w-10 inline-flex items-center justify-center rounded-lg border border-[#242723] text-[#F4F5F3] hover:bg-[#171916]"
          >
            {mobileOpen ? (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M18 6L6 18M6 6l12 12" strokeLinecap="round" />
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileOpen && (
          <div className="md:hidden border-t border-[#1E211D] bg-[#0B0C0B] px-4 py-4 space-y-3">
            <div className="flex flex-col gap-2 text-sm font-medium text-[#A7AEA3]">
              <a href="#explore-gyms" onClick={() => setMobileOpen(false)} className="py-2 hover:text-[#F4F5F3]">
                Jelajah Gym
              </a>
              <a href="#features" onClick={() => setMobileOpen(false)} className="py-2 hover:text-[#F4F5F3]">
                Fitur
              </a>
              <a href="#categories" onClick={() => setMobileOpen(false)} className="py-2 hover:text-[#F4F5F3]">
                Kategori Alat
              </a>
              <a href="#testimonials" onClick={() => setMobileOpen(false)} className="py-2 hover:text-[#F4F5F3]">
                Testimoni
              </a>
              <Link href="/auth/login-owner" onClick={() => setMobileOpen(false)} className="py-2 hover:text-[#F4F5F3]">
                Portal Pemilik Gym
              </Link>
            </div>
            <div className="pt-2 flex items-center gap-2.5">
              <Link
                href="/auth/login-student"
                className="flex-1 text-center px-4 py-2.5 text-sm font-medium text-[#F4F5F3] border border-[#2A2E28] rounded-lg"
              >
                Masuk
              </Link>
              <Link
                href="/auth/register-student"
                className="flex-1 text-center px-4 py-2.5 text-sm font-semibold bg-[#B8F552] text-[#0B0C0B] rounded-lg"
              >
                Daftar Gratis
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
