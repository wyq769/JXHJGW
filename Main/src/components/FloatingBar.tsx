"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

function Icon({ name }: { name: "wecom" | "spec" | "inquiry" | "top" }) {
  if (name === "wecom") {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <rect x="3.5" y="3.5" width="6.2" height="6.2" rx="1" />
        <rect x="14.3" y="3.5" width="6.2" height="6.2" rx="1" />
        <rect x="3.5" y="14.3" width="6.2" height="6.2" rx="1" />
        <path d="M14.5 14.5h2.2v2.2h-2.2zM18.7 18.7h1.8v1.8h-1.8zM14.5 20.2h2.2M20.5 14.5v2.2" strokeLinejoin="round" />
      </svg>
    );
  }
  if (name === "spec") {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <rect x="4" y="3.5" width="16" height="17" rx="1.5" />
        <path d="M8 8h8M8 12h8M8 16h5" strokeLinecap="round" />
      </svg>
    );
  }
  if (name === "inquiry") {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <path d="M4 5.5h16v11H9l-4 3v-3H4z" strokeLinejoin="round" />
        <path d="M8 9.5h8M8 12.5h5" strokeLinecap="round" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
      <path d="M12 19V5M6 11l6-6 6 6" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export default function FloatingBar() {
  const pathname = usePathname() ?? "/";
  const isEn = pathname.startsWith("/en");
  const contactHref = isEn ? "/en/contact/" : "/contact/";
  const [qrOpen, setQrOpen] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setQrOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!qrOpen) return;

    closeButtonRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setQrOpen(false);
        triggerRef.current?.focus();
      }
    };
    const onPointerDown = (event: PointerEvent) => {
      if (rootRef.current && !rootRef.current.contains(event.target as Node)) {
        setQrOpen(false);
      }
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [qrOpen]);

  const closeQr = () => {
    setQrOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  };

  const activeButton = "bg-brand text-white";
  const idleButton = "text-ink-2 hover:bg-brand hover:text-white";

  return (
    <aside
      ref={rootRef}
      aria-label={isEn ? "Quick actions" : "快捷操作"}
      className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 2xl:block"
    >
      <div className="flex flex-col overflow-hidden rounded-xs border border-line bg-white shadow-[0_18px_45px_-24px_rgba(11,53,87,0.55)]">
        <button
          ref={triggerRef}
          type="button"
          onClick={() => setQrOpen((open) => !open)}
          aria-haspopup="dialog"
          aria-expanded={qrOpen}
          aria-controls="wecom-qr-panel"
          aria-label={isEn ? (qrOpen ? "Close WeCom contact QR code" : "Open WeCom contact QR code") : qrOpen ? "关闭企业微信联系二维码" : "打开企业微信联系二维码"}
          className={`group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] transition-colors ${qrOpen ? activeButton : idleButton}`}
        >
          <Icon name="wecom" />
          {isEn ? "WeCom" : "企业微信"}
        </button>
        {!isEn && (
          <Link href="/products/specs/" className={`group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] transition-colors ${idleButton}`}>
            <Icon name="spec" />
            规格表
          </Link>
        )}
        <Link href={contactHref} className={`group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] transition-colors ${idleButton}`}>
          <Icon name="inquiry" />
          {isEn ? "Inquiry" : "询价"}
        </Link>
        <a href="#top" className={`group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 text-[11px] transition-colors ${idleButton}`}>
          <Icon name="top" />
          {isEn ? "Top" : "顶部"}
        </a>
      </div>

      {qrOpen && (
        <div
          id="wecom-qr-panel"
          role="dialog"
          aria-labelledby="wecom-qr-title"
          className="absolute right-full top-1/2 z-10 mr-3 w-[236px] -translate-y-1/2 overflow-hidden rounded-sm border border-line bg-white shadow-[0_24px_60px_-26px_rgba(11,53,87,0.55)]"
        >
          <div className="h-1 w-full bg-gradient-to-r from-brand via-[#2B6FD4] to-accent" aria-hidden />
          <div className="relative p-4 pt-3.5">
            <button
              ref={closeButtonRef}
              type="button"
              onClick={closeQr}
              aria-label={isEn ? "Close WeCom QR code" : "关闭企业微信联系二维码"}
              className="absolute right-2.5 top-2.5 flex h-7 w-7 items-center justify-center rounded-full text-ink-3 transition-colors hover:bg-[#EEF4FA] hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand"
            >
              <svg viewBox="0 0 20 20" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden>
                <path d="m5 5 10 10M15 5 5 15" strokeLinecap="round" />
              </svg>
            </button>
            <p className="font-mono text-[9px] font-semibold tracking-[0.18em] text-accent">WECOM CONTACT</p>
            <p id="wecom-qr-title" className="mt-1 pr-8 text-[15px] font-bold text-ink">
              {isEn ? "Connect on WeCom" : "企业微信联系"}
            </p>
            <p className="mt-1 text-[11px] leading-[1.7] text-ink-3">
              {isEn ? "Scan the QR code to chat with us about product selection and inquiries." : "扫码添加企业微信，沟通选型与询价。"}
            </p>
            <div className="mt-3.5 flex justify-center">
              <div className="rounded-sm border border-line bg-white p-2 shadow-[0_12px_28px_-22px_rgba(11,53,87,0.55)]">
                {site.wecomQr ? (
                  <Image
                    src={site.wecomQr}
                    alt={isEn ? "WeCom contact QR code" : "企业微信联系二维码"}
                    width={156}
                    height={156}
                    unoptimized
                    className="h-[156px] w-[156px] object-contain"
                  />
                ) : (
                  <div
                    role="img"
                    aria-label={isEn ? "Reserved space for WeCom contact QR code" : "企业微信联系二维码预留位置"}
                    className="h-[156px] w-[156px] rounded-xs border border-dashed border-[#C9D8E5] bg-[#FAFCFE]"
                  />
                )}
              </div>
            </div>
            <p className="mt-2.5 text-center text-[10px] tracking-[0.08em] text-ink-3">
              {isEn ? "WECOM QR CODE" : "企业微信二维码"}
            </p>
          </div>
        </div>
      )}
    </aside>
  );
}
