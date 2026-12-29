"use client";

import { usePathname } from "next/navigation";

export default function SkipLink() {
  const isEn = (usePathname() ?? "").startsWith("/en");
  return (
    <a
      href="#main-content"
      className="sr-only z-[100] rounded-xs bg-brand px-4 py-2 text-[14px] font-medium text-white focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:outline-none focus:ring-2 focus:ring-white"
    >
      {isEn ? "Skip to main content" : "跳到主要内容"}
    </a>
  );
}
