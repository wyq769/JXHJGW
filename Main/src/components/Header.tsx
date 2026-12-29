"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { nav, site } from "@/content/site";
import { navEn, ui } from "@/content/site-en";
import Logo from "./Logo";
import LangSwitch from "./LangSwitch";

export default function Header() {
  const pathname = usePathname() ?? "";
  const isEn = pathname.startsWith("/en");
  const items = isEn ? navEn : nav;
  const t = ui[isEn ? "en" : "zh"];
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 6);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" || href === "/en/" ? pathname === href : pathname.startsWith(href);

  return (
    <header className="sticky top-0 z-50">
      <div className="hidden bg-brand-dark text-white/80 md:block">
        <div className="container-x flex h-9 items-center justify-between gap-4 text-[12px]">
          <div className="flex min-w-0 items-center gap-6">
            <span className="flex min-w-0 items-center gap-1.5">
              <span className="shrink-0 text-white/50">{t.address}</span>
              <span className="truncate">{isEn ? "North Side of Junshan Rongqi Ave., Yunshan EDZ, Yongxiu, Jiujiang, Jiangxi" : site.address}</span>
            </span>
            <span className="hidden shrink-0 items-center gap-1.5 xl:flex">
              <span className="text-white/50">{t.hours}</span>
              {isEn ? "Mon–Sat 08:00–18:00 (GMT+8)" : site.hours}
            </span>
          </div>
          <div className="flex shrink-0 items-center gap-5">
            <a href={`tel:${site.phone}`} className="num flex items-center gap-1.5 text-white transition-colors hover:text-white/75">
              <span className="text-white/50">{t.hotline}</span> {site.phoneDisplay}
            </a>
            <span className="h-3 w-px bg-white/20" />
            <Link href={isEn ? "/en/contact/" : "/contact/"} className="transition-colors hover:text-white">
              {t.inquiry}
            </Link>
            <LangSwitch />
          </div>
        </div>
      </div>

      <div className={`border-b border-line bg-white/95 backdrop-blur transition-shadow ${scrolled ? "shadow-[0_10px_30px_-20px_rgba(11,53,87,0.5)]" : ""}`}>
        <div className="container-x flex h-16 items-center justify-between gap-4 md:h-[74px]">
          <Logo lang={isEn ? "en" : "zh"} />

          <nav aria-label={isEn ? "Primary navigation" : "主导航"} className="hidden items-center gap-0.5 lg:flex">
            {items.map((item) => (
              <div key={item.href} className="group relative">
                <Link
                  href={item.href}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  className={`relative flex h-[74px] items-center whitespace-nowrap px-3 text-[14.5px] transition-colors ${
                    isActive(item.href) ? "text-brand" : "text-ink hover:text-brand"
                  }`}
                >
                  {item.label}
                  {item.children && <span aria-hidden className="ml-1 text-[10px] text-ink-3">▾</span>}
                  {isActive(item.href) && <span className="absolute bottom-0 left-3 right-3 h-[3px] bg-brand" />}
                </Link>
                {item.children && (
                  <div className="invisible absolute left-0 top-full min-w-[176px] translate-y-1 border border-line bg-white py-1 opacity-0 shadow-[0_18px_40px_-24px_rgba(11,53,87,0.45)] transition-all group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        className="block px-4 py-2.5 text-[14px] text-ink-2 transition-colors hover:bg-brand-tint hover:text-brand focus:bg-brand-tint focus:text-brand"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>

          <div className="hidden shrink-0 items-center gap-3 lg:flex">
            <a href={`tel:${site.phone}`} className="flex flex-col leading-tight whitespace-nowrap max-xl:hidden">
              <span className="text-[11px] text-ink-3">{t.hotline}</span>
              <span className="num text-[16px] font-semibold text-brand">{site.phoneDisplay}</span>
            </a>
            <Link href={isEn ? "/en/contact/" : "/contact/"} className="btn-accent h-10 whitespace-nowrap">
              {t.quote}
              <span aria-hidden>→</span>
            </Link>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            aria-label={open ? (isEn ? "Close menu" : "关闭菜单") : isEn ? "Open menu" : "打开菜单"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            onClick={() => setOpen((value) => !value)}
            className="flex h-10 w-10 items-center justify-center rounded-xs border border-line lg:hidden"
          >
            <span className="relative block h-[14px] w-5">
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition-all ${open ? "top-[6px] rotate-45" : "top-0"}`} />
              <span className={`absolute left-0 top-[6px] h-[2px] w-5 bg-ink transition-all ${open ? "opacity-0" : ""}`} />
              <span className={`absolute left-0 h-[2px] w-5 bg-ink transition-all ${open ? "top-[6px] -rotate-45" : "top-[12px]"}`} />
            </span>
          </button>
        </div>

        {open && (
          <div id="mobile-menu" className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-line bg-white lg:hidden">
            <div className="container-x py-2">
              <div className="flex items-center justify-between border-b border-line/70 py-2">
                <span className="text-[12px] text-ink-3">语言 / Language</span>
                <LangSwitch variant="light" />
              </div>
              {items.map((item) => (
                <div key={item.href} className="border-b border-line/70 last:border-0">
                  <Link
                    href={item.href}
                    aria-current={isActive(item.href) ? "page" : undefined}
                    className={`flex h-11 items-center justify-between text-[15px] ${isActive(item.href) ? "text-brand" : "text-ink"}`}
                  >
                    {item.label}
                    <span aria-hidden className="text-ink-3">›</span>
                  </Link>
                  {item.children && (
                    <div className="mb-2 flex flex-wrap gap-2">
                      {item.children.map((child) => (
                        <Link key={child.href} href={child.href} className="tag-brand">
                          {child.label}
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              ))}
              <div className="flex gap-3 py-4">
                <a href={`tel:${site.phone}`} className="btn-primary flex-1">
                  {isEn ? "Call us" : "电话咨询"}
                </a>
                <Link href={isEn ? "/en/contact/" : "/contact/"} className="btn-accent flex-1">
                  {t.quote}
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
