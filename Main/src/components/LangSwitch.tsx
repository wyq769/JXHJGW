"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const MAP: [RegExp, string][] = [
  [/^\/products/, "/en/products/"],
  [/^\/cases/, "/en/cases/"],
  [/^\/about/, "/en/about/"],
  [/^\/contact/, "/en/contact/"],
];

export default function LangSwitch({ variant = "dark" }: { variant?: "dark" | "light" }) {
  const pathname = usePathname() ?? "/";
  const isEn = pathname.startsWith("/en");
  const zhHref = isEn ? pathname.replace(/^\/en/, "") || "/" : pathname;
  const enHref = isEn
    ? pathname
    : MAP.find(([re]) => re.test(pathname))?.[1] ?? "/en/";

  const dark = variant === "dark";
  const base = "px-2 py-[3px] text-[11.5px] leading-none transition-colors";
  const on = dark ? "bg-white text-brand-dark" : "bg-brand text-white";
  const off = dark ? "text-white/60 hover:text-white" : "text-ink-3 hover:text-brand";
  const box = dark ? "border-white/20 bg-white/5" : "border-line bg-white";
  const divider = dark ? "bg-white/15" : "bg-line";

  return (
    <span className={`flex items-center overflow-hidden rounded-xs border ${box}`}>
      <Link href={zhHref} className={`${base} ${isEn ? off : on}`} aria-current={isEn ? undefined : "true"}>
        中文
      </Link>
      <span className={`h-3 w-px ${divider}`} />
      <Link href={enHref} className={`${base} ${isEn ? on : off}`} aria-current={isEn ? "true" : undefined}>
        EN
      </Link>
    </span>
  );
}
