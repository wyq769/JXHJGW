"use client";

import Image from "next/image";
import { useState } from "react";
import PipeRing from "@/components/PipeRing";
import PipeSection from "@/components/PipeSection";
import type { ProductPhoto } from "@/content/productMedia";

type ProductSectionSpec = {
  dn: number;
  en: number;
  sdr: string;
  pn: string;
};

export default function ProductGallery({
  photos,
  productName,
  priority = false,
  section,
  specCount,
}: {
  photos: ProductPhoto[];
  productName: string;
  priority?: boolean;
  section?: ProductSectionSpec;
  specCount: number;
}) {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [keyboardFocused, setKeyboardFocused] = useState(false);

  const current = photos[active] ?? photos[0];
  const hasPhoto = Boolean(current);
  const revealed = hasPhoto && (hovered || pinned || keyboardFocused);
  const schematicKind = section ? "结构示意" : "产品示意";
  const exampleSpec = section
    ? `示例规格：DN${section.dn} · ${section.sdr} · ${section.pn}`
    : `共 ${specCount} 种常规规格`;

  const graphic = (
    <>
      <div className="mb-3 flex items-center justify-between gap-3 px-1">
        <span className="inline-flex items-center gap-2 text-[12px] font-medium text-brand">
          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand/60" />
          {hasPhoto ? schematicKind : "资料示意"}
        </span>
        {hasPhoto ? (
          <span className="whitespace-nowrap text-[11px] font-medium text-brand">
            <span className="hidden md:inline">移入查看实物图 →</span>
            <span className="md:hidden">点按查看实物图 →</span>
          </span>
        ) : (
          <span className="whitespace-nowrap text-[11px] text-ink-3">{schematicKind}</span>
        )}
      </div>

      {section ? (
        <div className="flex min-h-0 flex-1 items-center justify-center px-2">
          <PipeSection
            dn={section.dn}
            en={section.en}
            sdr={section.sdr}
            pn={section.pn}
            className="h-full max-h-[260px] w-full"
          />
        </div>
      ) : (
        <div className="flex min-h-0 flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
          <PipeRing color="#12507F" size={96} />
          <p className="text-[13px] leading-[1.9] text-ink-2">
            具体规格与配置以
            <a href="#spec" tabIndex={revealed ? -1 : undefined} className="mx-1 text-brand hover:underline">
              规格参数表
            </a>
            为准，选型可致电销售工程师。
          </p>
        </div>
      )}

      <div className="flex items-center justify-between gap-4 border-t border-line px-2 pt-3 text-[11px] text-ink-3">
        <span>{exampleSpec}</span>
        <a href="#spec" tabIndex={revealed ? -1 : undefined} className="shrink-0 text-brand hover:underline">
          全部规格 →
        </a>
      </div>
    </>
  );

  if (!current) {
    return <div className="rounded-xs border border-line bg-soft p-4">{graphic}</div>;
  }

  return (
    <>
      <figure
        className="overflow-hidden rounded-xs border border-line bg-white shadow-[0_12px_32px_-24px_rgba(11,53,87,0.55)]"
        onPointerEnter={(event) => {
          if (event.pointerType === "mouse") setHovered(true);
        }}
        onPointerLeave={(event) => {
          if (event.pointerType === "mouse") setHovered(false);
        }}
        onPointerCancel={(event) => {
          if (event.pointerType === "mouse") setHovered(false);
        }}
      >
        <div
          role="group"
          tabIndex={0}
          aria-label={`${productName}展示区。默认显示${schematicKind}，鼠标悬停、键盘聚焦或触屏点按可查看实物资料图。`}
          onClick={(event) => {
            const pointerType = (event.nativeEvent as PointerEvent).pointerType;
            if (pointerType && pointerType !== "mouse") setPinned((value) => !value);
          }}
          onFocus={(event) => {
            if (event.currentTarget.matches(":focus-visible")) setKeyboardFocused(true);
          }}
          onBlur={() => {
            setKeyboardFocused(false);
            setPinned(false);
          }}
          className="relative aspect-[16/10] cursor-default overflow-hidden bg-soft outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
        >
          <div
            aria-hidden={revealed}
            className={`absolute inset-0 flex w-full flex-col p-4 transition-[transform,opacity] duration-700 ease-out motion-reduce:transition-none ${
              revealed ? "-translate-x-6 opacity-0" : "translate-x-0 opacity-100"
            }`}
          >
            {graphic}
          </div>

          <div
            aria-hidden={!revealed}
            className={`absolute inset-0 z-10 overflow-hidden bg-brand-dark transition-[transform,opacity] duration-700 ease-out will-change-transform motion-reduce:transition-none ${
              revealed ? "translate-x-0 opacity-100" : "translate-x-full opacity-0"
            }`}
          >
            <Image
              key={current.src}
              src={current.src}
              alt={current.alt}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 600px"
              className="object-cover"
            />
            <span className="absolute left-4 top-4 rounded-full bg-brand-dark/85 px-3 py-1.5 text-[11px] font-medium tracking-wide text-white backdrop-blur">
              实物资料图
            </span>
          </div>
        </div>

        {photos.length > 1 && revealed && (
          <div className="flex gap-2 overflow-x-auto border-t border-line p-3" aria-label={`${productName} 图片切换`}>
            {photos.map((photo, index) => (
              <button
                key={`${photo.src}-${index}`}
                type="button"
                onClick={() => setActive(index)}
                aria-label={`查看：${photo.caption}`}
                aria-pressed={index === active}
                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-xs border-2 transition-colors ${
                  index === active ? "border-brand" : "border-transparent opacity-70 hover:opacity-100"
                }`}
              >
                <Image src={photo.src} alt="" fill sizes="80px" className="object-cover" />
              </button>
            ))}
          </div>
        )}

        <figcaption className="border-t border-line p-4">
          <div className="flex items-start justify-between gap-3">
            <p className="min-h-[40px] text-[13px] font-semibold leading-relaxed text-ink">
              {revealed ? current.caption : `${productName} · ${schematicKind}`}
            </p>
            <span
              className={`shrink-0 rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors duration-300 ${
                revealed ? "bg-brand-tint text-brand" : "bg-soft text-ink-2"
              }`}
            >
              {revealed ? current.source : "图形化展示"}
            </span>
          </div>
          <p className="mt-2 min-h-[34px] text-[11px] leading-relaxed text-ink-3">
            {revealed
              ? "当前显示实物资料图；鼠标移出或再次点按可返回图形示意。"
              : "将鼠标移入图片区域，实物资料图会从右侧平滑滑入；触屏设备可点按切换。"}
          </p>
        </figcaption>
      </figure>

      <p className="mt-3 flex items-start gap-2 rounded-xs border border-line bg-soft px-3.5 py-2.5 text-[12px] leading-relaxed text-ink-2">
        <span
          aria-hidden
          className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-semibold text-brand"
        >
          i
        </span>
        图形示意与实物资料图均用于辅助识别产品外观；结构、尺寸与性能参数请以规格表和订货技术协议为准。
      </p>
    </>
  );
}
