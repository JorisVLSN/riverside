import * as React from "react";
import { cn } from "@/lib/utils";

type Props = React.ButtonHTMLAttributes<HTMLButtonElement> & { variant?: "primary" | "secondary" | "ghost" | "dark"; size?: "sm" | "md" | "lg" };

export function Button({ className, variant = "primary", size = "md", ...props }: Props) {
  return <button className={cn("inline-flex items-center justify-center gap-2 rounded-2xl font-bold transition active:translate-y-px disabled:pointer-events-none disabled:opacity-45", {
    "bg-orange-500 text-white shadow-[0_4px_0_#c6532b] hover:bg-orange-400": variant === "primary",
    "border border-slate-200 bg-white text-slate-800 shadow-sm hover:bg-slate-50": variant === "secondary",
    "text-slate-600 hover:bg-slate-100": variant === "ghost",
    "bg-slate-900 text-white shadow-[0_4px_0_#020617] hover:bg-slate-800": variant === "dark",
    "h-9 px-3 text-sm": size === "sm", "h-11 px-5 text-sm": size === "md", "h-13 px-7 text-base": size === "lg",
  }, className)} {...props} />;
}

