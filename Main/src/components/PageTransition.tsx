"use client";

import { usePathname } from "next/navigation";
import type { ReactNode } from "react";

export default function PageTransition({ children }: { children: ReactNode }) {
  const pathname = usePathname() ?? "/";

  return (
    <>
      <div className="route-bar" key={`bar-${pathname}`} aria-hidden />
      <div className="page-enter" key={pathname}>
        {children}
      </div>
    </>
  );
}
