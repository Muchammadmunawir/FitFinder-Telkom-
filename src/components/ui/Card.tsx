import type { HTMLAttributes } from "react";

export function Card({ className = "", ...props }: HTMLAttributes<HTMLElement>) {
  return (
    <section
      className={`rounded-2xl border border-[#242723] bg-[#141614] text-[#F4F5F3] ${className}`}
      {...props}
    />
  );
}
