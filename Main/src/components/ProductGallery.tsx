"use client";

import Image from "next/image";
import { useState } from "react";
import type { ProductPhoto } from "@/content/productMedia";

export default function ProductGallery({
  photos,
  productName,
  priority = false,
}: {
  photos: ProductPhoto[];
  productName: string;
  priority?: boolean;
}) {
  const [active, setActive] = useState(0);
  const current = photos[active] ?? photos[0];
  if (!current) return null;

  return (
    <div>
      <figure className="overflow-hidden rounded-xs border border-line bg-white shadow-[0_12px_32px_-24px_rgba(11,53,87,0.55)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-soft">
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

        {photos.length > 1 && (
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
            <p className="text-[13px] font-semibold leading-relaxed text-ink">{current.caption}</p>
            <span className="shrink-0 rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-medium text-brand">
              {current.source}
            </span>
          </div>
          <p className="mt-2 text-[11px] leading-relaxed text-ink-3">
            图片用于展示产品外观，具体口径、壁厚、压力等级或环刚度以规格参数表及订货确认为准。
          </p>
        </figcaption>
      </figure>

      <p className="mt-3 flex items-start gap-2 rounded-xs border border-line bg-soft px-3.5 py-2.5 text-[12px] leading-relaxed text-ink-2">
        <span aria-hidden className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-brand/10 text-[10px] font-semibold text-brand">
          i
        </span>
        本图为企业画册资料图，用于辅助识别产品外观；结构、尺寸与性能参数请以规格表和订货技术协议为准。
      </p>
    </div>
  );
}
