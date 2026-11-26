import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "lime" | "primary" | "ghost" | "light" | "warm" | "dark";

const base =
  "group relative inline-flex min-h-12 items-center justify-center gap-2 overflow-hidden rounded-full px-6 text-[15px] font-semibold leading-none transition-[transform,background-color,color,box-shadow,border-color] duration-300 ease-out active:scale-[.98] select-none whitespace-nowrap";

const variants: Record<Variant, string> = {
  lime: "bg-lime text-ink shadow-[0_10px_28px_-10px_rgba(152,224,0,.9)] hover:brightness-95",
  primary: "bg-brand text-white shadow-[0_10px_28px_-12px_rgba(111,80,125,.8)] hover:bg-brand-2 hover:shadow-[0_16px_34px_-12px_rgba(111,80,125,.9)]",
  ghost: "border border-ink/15 bg-transparent text-ink hover:border-brand hover:text-brand",
  light: "bg-white text-brand hover:bg-soft",
  warm: "bg-warm text-white hover:bg-[#b87a49]",
  dark: "border border-white/25 bg-white/5 text-white hover:bg-white/12",
};

interface Common { variant?: Variant; className?: string; children: ReactNode; }

export function Button({ variant = "primary", className, children, ...p }: Common & ComponentProps<"button">) {
  return <button className={cn(base, variants[variant], className)} {...p}>{children}</button>;
}

export function ButtonLink({ variant = "primary", className, children, href, ...p }: Common & Omit<ComponentProps<"a">, "href"> & { href: string }) {
  const external = /^(https?:|tel:|mailto:|yandexnavi:)/.test(href);
  const cls = cn(base, variants[variant], className);
  if (external) return <a className={cls} href={href} {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})} {...p}>{children}</a>;
  return <Link className={cls} href={href} {...p}>{children}</Link>;
}
