import type { ReactNode } from "react";
import { AppHeader } from "@/components/ui/AppHeader";
import { BottomNav } from "@/components/ui/BottomNav";

export function StudentLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#0B0C0B] text-[#F4F5F3] selection:bg-[#B8F552] selection:text-[#0B0C0B]">
      <AppHeader role="student" />
      {children}
      <BottomNav role="student" />
    </div>
  );
}
