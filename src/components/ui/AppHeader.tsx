"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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

          <div
            className="relative grid h-9 w-9 place-items-center rounded-lg border border-[#242723] bg-[#141614] text-[#9CA399]"
            title="Notifikasi"
            aria-label="Notifikasi"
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
          </div>

          <Link
            href={profileHref}
            className="flex items-center gap-2 rounded-xl border border-[#242723] bg-[#141614] p-1 pr-2.5 transition hover:border-[#383E34]"
            title="Buka Profil"
          >
            <div className="grid h-7 w-7 place-items-center rounded-lg bg-[#B8F552] text-xs font-bold text-[#0B0C0B]">
              {role === "owner" ? "TP" : "TU"}
            </div>
            <div className="hidden text-left sm:block">
              <p className="text-xs font-bold text-[#F4F5F3] leading-tight">
                {role === "owner" ? "Titan Power" : "Mahasiswa"}
              </p>
              <p className="text-[10px] text-[#7C8379] leading-tight">
                {role === "owner" ? "Mitra Sukabirus" : "Tel-U Pass"}
              </p>
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
