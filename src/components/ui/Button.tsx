import type { ButtonHTMLAttributes } from "react";

const variants = {
  primary: "bg-[#B8F552] text-[#0B0C0B] font-bold hover:bg-[#C8F872]",
  lime: "bg-[#B8F552] text-[#0B0C0B] font-bold hover:bg-[#C8F872]",
  secondary: "border border-[#262A24] bg-[#1A1D18] text-[#F4F5F3] hover:bg-[#222720] hover:border-[#373D34]",
  ghost: "text-[#9CA399] hover:text-[#F4F5F3] hover:bg-[#181B16]",
};

type Props = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: keyof typeof variants;
};

export function Button({ variant = "primary", className = "", ...props }: Props) {
  return (
    <button
      className={`rounded-xl px-4 py-2.5 text-sm font-semibold transition cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
      {...props}
    />
  );
}
