import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  variant?: "dark" | "lime" | "muted" | "outline";
  className?: string;
};

const variants = {
  dark: "border-[#242723] bg-[#161915] text-[#F4F5F3]",
  lime: "border-[#B8F552]/40 bg-[#B8F552]/15 text-[#B8F552]",
  muted: "border-[#242723] bg-[#141614] text-[#9CA399]",
  outline: "border-[#262A24] bg-transparent text-[#C5CBC0]",
};

export function Badge({ children, variant = "muted", className = "" }: Props) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1 text-[11px] font-semibold ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
