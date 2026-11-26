"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Icon, type IconName } from "./Icon";

type Role = "student" | "owner";

const studentItems: { href: string; label: string; icon: IconName }[] = [
  { href: "/student/home", label: "HOME", icon: "search" },
  { href: "/student/saved", label: "SAVED", icon: "bookmark" },
  { href: "/student/compare", label: "COMPARE", icon: "swap" },
  { href: "/student/profile", label: "PROFILE", icon: "profile" },
];

const ownerItems: { href: string; label: string; icon: IconName }[] = [
  { href: "/owner/dashboard", label: "DASHBOARD", icon: "grid" },
  { href: "/owner/profile-edit", label: "EDIT GYM", icon: "edit" },
  { href: "/owner/analytics", label: "ANALYTICS", icon: "spark" },
  { href: "/owner/profile", label: "PROFILE", icon: "profile" },
];

export function BottomNav({ role }: { role: Role }) {
  const pathname = usePathname();
  const items = role === "student" ? studentItems : ownerItems;

  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-[#1E211D] bg-[#0E100E]/95 backdrop-blur-md px-4 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 md:hidden">
      <div className={`mx-auto grid max-w-lg ${role === "owner" ? "grid-cols-4" : "grid-cols-4"}`}>
        {items.map((item) => {
          const active =
            pathname === item.href ||
            pathname.startsWith(item.href + "/");

          return (
            <Link
              key={`${item.href}-${item.label}`}
              href={item.href}
              className={`flex flex-col items-center gap-1 py-1 text-[9px] font-bold tracking-wide transition ${
                active ? "text-[#B8F552]" : "text-[#7C8379] hover:text-[#F4F5F3]"
              }`}
            >
              <Icon
                name={item.icon}
                size={18}
                className={active ? "text-[#B8F552]" : "text-[#7C8379]"}
              />
              <span>{item.label}</span>
              {active && <span className="h-1 w-1 rounded-full bg-[#B8F552]" />}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
