import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type Props = {
  label: string;
  value: string;
  note: string;
  icon: ReactNode;
  accent?: boolean;
};

export function StatsCard({ label, value, note, icon, accent = false }: Props) {
  return (
    <Card
      className={`p-4 flex items-center justify-between border ${
        accent
          ? "border-[#B8F552]/40 bg-[#161C14]"
          : "border-[#242723] bg-[#141614]"
      }`}
    >
      <div>
        <p className="text-[11px] font-medium uppercase tracking-wider text-[#9CA399]">
          {label}
        </p>
        <p className="mt-1 text-2xl font-bold text-[#F4F5F3] tabular-nums">
          {value}
        </p>
        <p
          className={`mt-1 text-[11px] font-medium ${
            accent ? "text-[#B8F552]" : "text-[#7C8379]"
          }`}
        >
          {note}
        </p>
      </div>
      <span
        className={`grid h-10 w-10 place-items-center rounded-xl border ${
          accent
            ? "border-[#B8F552]/40 bg-[#B8F552]/15 text-[#B8F552]"
            : "border-[#262A24] bg-[#1B1E19] text-[#F4F5F3]"
        }`}
      >
        {icon}
      </span>
    </Card>
  );
}
