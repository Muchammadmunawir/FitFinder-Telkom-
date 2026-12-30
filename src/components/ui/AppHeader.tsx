"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { getSession, type AuthUser } from "@/lib/auth-session";
import { Icon, type IconName } from "./Icon";

type NavLink = {
  href: string;
  label: string;
  icon: IconName;
};

const studentNavLinks: NavLink[] = [
  { href: "/student/home", label: "Home", icon: "search" },
  { href: "/student/saved", label: "Disimpan", icon: "bookmark" },
  { href: "/student/compare", label: "Bandingkan", icon: "swap" },
  { href: "/student/profile", label: "Profil KTM", icon: "profile" },
];

const ownerNavLinks: NavLink[] = [
  { href: "/owner/dashboard", label: "Dashboard", icon: "grid" },
  { href: "/owner/profile-edit", label: "Kelola Gym", icon: "edit" },
  { href: "/owner/analytics", label: "Analytics", icon: "spark" },
  { href: "/owner/profile", label: "Profil Mitra", icon: "profile" },
];

export function AppHeader({ role }: { role: "student" | "owner" }) {
  const pathname = usePathname();
  const navLinks = role === "student" ? studentNavLinks : ownerNavLinks;
  const profileHref = role === "student" ? "/student/profile" : "/owner/profile";
  const [sessionUser, setSessionUser] = useState<AuthUser | null>(null);
  const [notifOpen, setNotifOpen] = useState(false);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      setSessionUser(getSession());
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  const displayName =
    role === "owner"
      ? sessionUser?.gyms?.[0]?.name || sessionUser?.name || "Mitra Gym"
      : sessionUser?.name || "Mahasiswa";
  const displaySubtitle =
    role === "owner"
      ? sessionUser?.email || "Owner Portal"
      : sessionUser?.studentId
      ? `NIM ${sessionUser.studentId}`
      : "Tel-U Pass";
  const avatarInitials = displayName
    .split(" ")
    .filter(Boolean)
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#1E211D] bg-[#0E100E]/95 backdrop-blur-md px-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4">
        {/* Brand Logo */}
        <div className="flex items-center gap-6">
          <Link
            href={role === "student" ? "/student/home" : "/owner/dashboard"}
            className="group flex items-center gap-2.5 transition"
          >
            <div className="grid h-9 w-9 place-items-center rounded-lg bg-[#B8F552] text-[#0B0C0B] transition group-hover:scale-105">
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.4"
                aria-hidden="true"
              >
                <path
                  d="M6.5 6.5v11M17.5 6.5v11M3.5 9v6M20.5 9v6M6.5 12h11"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
            <div className="leading-tight">
              <div className="flex items-center gap-1.5 text-sm font-bold tracking-tight text-[#F4F5F3]">
                <span>FitFinder</span>
                <span className="text-[#B8F552]">.tel</span>
                <span className="rounded bg-[#1A1D18] border border-[#262A24] px-1.5 py-0.2 text-[9px] font-bold text-[#A7AEA3]">
                  {role === "student" ? "STUDENT" : "OWNER"}
                </span>
              </div>
              <p className="text-[10px] text-[#7C8379]">Kawasan Tel-U</p>
            </div>
          </Link>
        </div>

        {/* Center Pill Segmented Navigation (Like the Reference UI) */}
        <nav
          className="hidden md:flex items-center gap-1 p-1 rounded-full bg-[#161815] border border-[#242723]"
          aria-label="Navigasi dashboard"
        >
          {navLinks.map((link) => {
            const isActive =
              pathname === link.href ||
              pathname.startsWith(link.href + "/");

            return (
              <Link
                key={link.href}
                href={link.href}
                className={`flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold transition ${
                  isActive
                    ? "bg-[#F4F5F3] text-[#0B0C0B]"
                    : "text-[#9CA399] hover:text-[#F4F5F3] hover:bg-[#1C1F1A]"
                }`}
              >
                <Icon
                  name={link.icon}
                  size={14}
                  className={isActive ? "text-[#0B0C0B]" : "text-[#7C8379]"}
                />
                <span>{link.label}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Utilities: Quick Search, Notification, Profile */}
        <div className="flex items-center gap-2.5">
          <Link
            href={role === "student" ? "/student/home" : "/owner/dashboard"}
            className="grid h-9 w-9 place-items-center rounded-lg border border-[#242723] bg-[#141614] text-[#9CA399] transition hover:border-[#383E34] hover:text-[#F4F5F3]"
            title="Pencarian Cepat"
            aria-label="Pencarian Cepat"
          >
            <Icon name="search" size={16} />
          </Link>

          <div className="relative">
            <button
              type="button"
              onClick={() => setNotifOpen((prev) => !prev)}
              aria-expanded={notifOpen}
              aria-label="Notifikasi"
              className="relative grid h-9 w-9 place-items-center rounded-lg border border-[#242723] bg-[#141614] text-[#9CA399] transition hover:border-[#383E34] hover:text-[#F4F5F3] cursor-pointer"
              title="Notifikasi"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                aria-hidden="true"
              >
                <path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
                <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
              </svg>
              <span className="absolute top-2 right-2 h-2 w-2 rounded-full bg-[#B8F552]" />
            </button>

            {notifOpen && (
              <div
                role="status"
                className="absolute right-0 mt-2 w-72 rounded-2xl border border-[#242723] bg-[#141614] p-4 shadow-2xl z-50"
              >
                <div className="flex items-center justify-between border-b border-[#1E211D] pb-2">
                  <p className="text-xs font-bold text-[#F4F5F3]">Notifikasi</p>
                  <button
                    type="button"
                    onClick={() => setNotifOpen(false)}
                    aria-label="Tutup notifikasi"
                    className="text-[#7C8379] hover:text-[#F4F5F3] cursor-pointer"
                  >
                    <Icon name="x" size={14} />
                  </button>
                </div>
                <div className="mt-3 space-y-2.5 text-xs">
                  <div className="rounded-xl border border-[#242723] bg-[#0E100E] p-3">
                    <p className="font-semibold text-[#B8F552]">
                      {role === "owner" ? "Sinkronisasi Gym Aktif" : "Diskon KTM Tel-U Aktif"}
                    </p>
                    <p className="mt-1 text-[11px] text-[#9CA399] leading-relaxed">
                      {role === "owner"
                        ? "Perubahan harga, alat, dan fasilitas langsung tampil di pencarian mahasiswa."
                        : "Tunjukkan KTM aktif saat berkunjung ke gym mitra untuk mendapatkan potongan harga."}
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          <Link
            href={profileHref}
            className="flex items-center gap-2 rounded-xl border border-[#242723] bg-[#141614] p-1 pr-2.5 transition hover:border-[#383E34]"
            title="Buka Profil"
          >
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#B8F552] text-xs font-bold text-[#0B0C0B]">
              {avatarInitials}
            </div>
            <div className="hidden text-left sm:block max-w-[140px]">
              <p className="text-xs font-bold text-[#F4F5F3] leading-tight truncate">
                {displayName}
              </p>
              <p className="text-[10px] text-[#7C8379] leading-tight truncate">
                {displaySubtitle}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
