"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";

type ShowcaseItem = {
  id: "campus" | "workshop";
  kicker: string;
  title: string;
  alt: string;
  hint: string;
  description: string;
  src?: string;
  source?: string;
};

const items: ShowcaseItem[] = [
  {
    id: "campus",
    kicker: "SITE OVERVIEW",
    title: "厂区全景",
    alt: "惠洁管业厂区功能布局示意",
    hint: "厂区布局示意 · 非实景照片",
    description: "以功能分区和参观动线为线索了解厂区布局。示意图用于帮助理解厂区组织方式，不代表具体建筑外观或现场实景；到厂参观请提前电话联系确认安排。",
  },
  {
    id: "workshop",
    kicker: "EXTRUSION WORKSHOP",
    title: "挤出车间",
    alt: "挤出成型工艺环节示意",
    hint: "挤出成型工艺示意 · 非实景照片",
    description: "挤出成型通常包含原料上料与干燥、塑化挤出、口模定型、冷却、牵引与定长切割等环节。不同材质和管型的设备配置、工艺参数会有所不同，示意图不代表具体产线布局。",
  },
];

function ArrowIcon({ direction = "right" }: { direction?: "left" | "right" }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={`h-5 w-5 ${direction === "left" ? "rotate-180" : ""}`}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

function ShowcaseGlyph({ kind, large = false }: { kind: ShowcaseItem["id"]; large?: boolean }) {
  const className = large ? "h-28 w-48 md:h-36 md:w-64" : "h-20 w-36 md:h-28 md:w-48";
  if (kind === "campus") {
    return (
      <svg viewBox="0 0 200 120" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M12 102h176" strokeLinecap="round" />
        <path d="M25 102V63l34-13v22l38-24v54M59 102V43l44-25v84M103 102V68h49v34" strokeLinejoin="round" />
        <path d="M130 68V27h14v41M137 27V12" strokeLinejoin="round" />
        <path d="M34 72h10M51 72h9M72 57h12M72 72h12M72 87h12M116 79h8v9h-8zM132 79h8v9h-8z" />
        <path d="M164 102V86h16v16M165 86c0-9 15-9 15 0" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 200 120" className={className} fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d="M12 102h176" strokeLinecap="round" />
      <rect x="25" y="43" width="62" height="42" rx="3" />
      <rect x="31" y="52" width="24" height="24" rx="2" />
      <path d="M43 52v24M31 64h24M87 58h23v12H87M110 52h68M110 64h68M110 76h68" />
      <circle cx="135" cy="43" r="6" />
      <path d="M135 37v-9M126 43h-7M144 43h7" />
      <path d="M29 85v10M86 85v10M151 76v10" strokeLinecap="round" />
    </svg>
  );
}

export default function AboutShowcase() {
  const [active, setActive] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const isOpen = active !== null;

  useEffect(() => {
    if (!isOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActive(null);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setActive((current) => (current === null ? current : (current - 1 + items.length) % items.length));
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        setActive((current) => (current === null ? current : (current + 1) % items.length));
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen]);

  const current = active === null ? null : items[active];

  return (
    <>
      <div className="grid gap-5 md:grid-cols-2 md:gap-6">
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            onClick={() => setActive(index)}
            aria-haspopup="dialog"
            aria-label={`查看${item.title}`}
            className="card card-hover group relative flex w-full flex-col overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2"
          >
            <div className={`relative aspect-[16/10] w-full overflow-hidden border-b border-line ${item.src ? "bg-soft" : "media-ph"}`}>
              {item.src ? (
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="media-img"
                />
              ) : (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 px-5 pb-4 text-center text-brand/70">
                  <ShowcaseGlyph kind={item.id} />
                  <span className="rounded-full border border-brand/15 bg-white/90 px-3 py-1 text-[12px] font-medium text-brand shadow-sm">
                    示意导览
                  </span>
                  <span className="text-[11px] text-ink-3">点击查看示意大图与说明</span>
                </div>
              )}
              {item.src && item.source && (
                <span className="absolute bottom-3 right-3 z-20 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur">
                  {item.source}
                </span>
              )}
            </div>
            <div className="flex w-full items-center justify-between gap-4 bg-white px-5 py-5 md:px-6">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-3">{item.kicker}</p>
                <h3 className="mt-1 text-[20px] font-semibold text-ink transition-colors group-hover:text-brand md:text-[24px]">
                  {item.title}
                </h3>
              </div>
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-line text-brand transition-all group-hover:border-brand group-hover:bg-brand group-hover:text-white">
                <ArrowIcon />
              </span>
            </div>
          </button>
        ))}
      </div>

      {current && active !== null && typeof document !== "undefined" && createPortal(
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#051826]/85 p-4 backdrop-blur-sm md:p-8"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setActive(null);
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="about-showcase-title"
            className="anim-in relative max-h-[92vh] w-full max-w-5xl overflow-y-auto rounded-xs bg-white shadow-2xl"
          >
            <div className={`relative aspect-[4/3] w-full overflow-hidden sm:aspect-[16/9] ${current.src ? "bg-brand-dark" : "media-ph"}`}>
              {current.src ? (
                <Image
                  src={current.src}
                  alt={current.alt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 960px"
                  className="object-contain"
                />
              ) : (
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-4 px-14 text-center text-brand/70 sm:px-20">
                  <ShowcaseGlyph kind={current.id} large />
                  <span className="rounded-full border border-brand/15 bg-white/90 px-4 py-1.5 text-[13px] font-medium text-brand shadow-sm">
                    示意导览
                  </span>
                  <span className="text-[12px] leading-relaxed text-ink-3">{current.hint}</span>
                </div>
              )}

              <button
                ref={closeRef}
                type="button"
                onClick={() => setActive(null)}
                aria-label="关闭展示"
                className="absolute right-3 top-3 z-30 flex h-10 w-10 items-center justify-center rounded-full bg-white/95 text-ink shadow-md transition-colors hover:bg-white hover:text-brand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:right-4 md:top-4"
              >
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setActive((active - 1 + items.length) % items.length)}
                aria-label="查看上一项"
                className="absolute left-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/85 text-brand shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:left-4"
              >
                <ArrowIcon direction="left" />
              </button>
              <button
                type="button"
                onClick={() => setActive((active + 1) % items.length)}
                aria-label="查看下一项"
                className="absolute right-3 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/60 bg-white/85 text-brand shadow-sm backdrop-blur transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand md:right-4"
              >
                <ArrowIcon />
              </button>

              <span className="absolute bottom-3 left-4 z-20 rounded-full bg-ink/65 px-3 py-1 text-[11px] tracking-wide text-white backdrop-blur">
                {String(active + 1).padStart(2, "0")} / {String(items.length).padStart(2, "0")}
              </span>
            </div>

            <div className="flex flex-col gap-5 px-5 py-5 md:flex-row md:items-start md:justify-between md:px-7 md:py-6">
              <div className="min-w-0">
                <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-ink-3">{current.kicker}</p>
                <h3 id="about-showcase-title" className="mt-1 text-[24px] font-bold tracking-tight text-ink md:text-[28px]">
                  {current.title}
                </h3>
                <p className="mt-2 max-w-2xl text-[14px] leading-[1.85] text-ink-2">{current.description}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-2">
                {items.map((item, index) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActive(index)}
                    aria-pressed={index === active}
                    className={`rounded-full border px-3 py-1.5 text-[12px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand ${
                      index === active
                        ? "border-brand bg-brand text-white"
                        : "border-line bg-white text-ink-2 hover:border-brand hover:text-brand"
                    }`}
                  >
                    {item.title}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>,
        document.body
      )}
    </>
  );
}
