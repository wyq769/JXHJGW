"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { site } from "@/content/site";

function Icon({ name }: { name: "phone" | "spec" | "inquiry" | "top" }) {
  if (name === "phone") {
    return (
      <svg viewBox="0 0 24 24" className="h-[17px] w-[17px]" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden>
        <path d="M5.2 3.8h3.2l1.5 4-2 1.3a14 14 0 0 0 6.9 6.9l1.3-2 4 1.5v3.2a2 2 0 0 1-2.2 2A16.5 16.5 0 0 1 3.2 6a2 2 0 0 1 2-2.2Z" strokeLinejoin="round" />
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
  return (
    <div aria-label={isEn ? "Quick actions" : "快捷操作"} className="fixed right-3 top-1/2 z-40 hidden -translate-y-1/2 flex-col overflow-hidden rounded-xs border border-line bg-white shadow-[0_18px_45px_-24px_rgba(11,53,87,0.55)] 2xl:flex">
      <a
        href={`tel:${site.phone}`}
        className="group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] text-ink-2 transition-colors hover:bg-brand hover:text-white"
      >
        <Icon name="phone" />
        {isEn ? "Call" : "电话"}
      </a>
      {!isEn && (
        <Link href="/products/specs/" className="group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] text-ink-2 transition-colors hover:bg-brand hover:text-white">
          <Icon name="spec" />
          规格表
        </Link>
      )}
      <Link href={contactHref} className="group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 border-b border-line text-[11px] text-ink-2 transition-colors hover:bg-brand hover:text-white">
        <Icon name="inquiry" />
        {isEn ? "Inquiry" : "询价"}
      </Link>
      <a href="#top" className="group flex h-[62px] w-[62px] flex-col items-center justify-center gap-1 text-[11px] text-ink-2 transition-colors hover:bg-brand hover:text-white">
        <Icon name="top" />
        {isEn ? "Top" : "顶部"}
      </a>
    </div>
  );
}
