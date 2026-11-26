import type { InputHTMLAttributes, ReactNode } from "react";
import { Icon, type IconName } from "./Icon";

type Props = InputHTMLAttributes<HTMLInputElement> & {
  label?: string;
  icon?: IconName;
  action?: ReactNode;
};

export function Input({ label, icon, action, id, className = "", ...props }: Props) {
  const inputId = id ?? props.name ?? label?.toLowerCase().replaceAll(" ", "-");
  return (
    <label htmlFor={inputId} className="block space-y-1.5">
      {label && <span className="text-xs font-medium text-[#C5CBC0]">{label}</span>}
      <span className="flex items-center gap-3 rounded-xl border border-[#242723] bg-[#111310] px-3.5 py-2.5 transition focus-within:border-[#B8F552] focus-within:ring-1 focus-within:ring-[#B8F552]">
        {icon && <Icon name={icon} size={18} className="shrink-0 text-[#7C8379]" />}
        <input
          id={inputId}
          className={`min-w-0 flex-1 bg-transparent text-sm text-[#F4F5F3] outline-none placeholder:text-[#686F64] ${className}`}
          {...props}
        />
        {action}
      </span>
    </label>
  );
}
