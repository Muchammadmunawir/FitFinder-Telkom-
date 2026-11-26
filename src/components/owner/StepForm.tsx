import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

type Props = { step: string; title: string; detail: string; children: ReactNode };

export function StepForm({ step, title, detail, children }: Props) {
  return (
    <Card className="p-5 border border-[#242723] bg-[#141614]">
      <div className="mb-5 flex items-start justify-between gap-3 border-b border-[#1E211D] pb-4">
        <div className="flex items-center gap-3">
          <div className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-[#B8F552] text-xs font-bold text-[#0B0C0B]">
            {step}
          </div>
          <div>
            <h2 className="text-sm font-bold text-[#F4F5F3]">{title}</h2>
            <p className="mt-0.5 text-xs text-[#9CA399]">{detail}</p>
          </div>
        </div>
        <span className="rounded-md border border-[#262A24] bg-[#1A1D18] px-2.5 py-1 text-[11px] font-semibold text-[#A7AEA3]">
          Langkah {step} dari 4
        </span>
      </div>
      {children}
    </Card>
  );
}
