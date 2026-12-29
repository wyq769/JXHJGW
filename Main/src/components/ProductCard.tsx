import Image from "next/image";
import Link from "next/link";
import { getCategory, type Product } from "@/content/products";
import { getProductPhotos } from "@/content/productMedia";
import { materialColor } from "@/content/site";
import PipeRing from "./PipeRing";

export default function ProductCard({ p }: { p: Product }) {
  const color = materialColor[p.material] ?? "#12507F";
  const category = getCategory(p.category);
  const photo = getProductPhotos(p.slug)[0];

  return (
    <Link
      href={`/products/${p.slug}/`}
      className="card card-hover group relative flex flex-col overflow-hidden"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px]" style={{ background: color }} />

      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-soft">
        {photo ? (
          <Image
            src={photo.src}
            alt={photo.alt}
            fill
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div
            className="absolute inset-0 flex flex-col items-center justify-center gap-2.5"
            style={{ background: `radial-gradient(circle at 50% 42%, ${color}1f, transparent 60%)` }}
          >
            <PipeRing color={color} size={78} />
            <span className="rounded-full border border-brand/15 bg-white/90 px-3 py-1 text-[12px] font-medium text-brand shadow-sm">
              结构示意
            </span>
            <span className="text-[11px] text-ink-3">外观以实物样品为准</span>
          </div>
        )}

        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-brand shadow-sm backdrop-blur">
          {category?.name ?? "产品"}
        </span>
        {photo && (
          <span className="absolute bottom-3 right-3 rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur">
            {photo.source}
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-ink-3">{category?.en ?? p.category}</span>
          <span className="tag !bg-brand-tint !text-brand">{p.material}</span>
        </div>
        <h3 className="mt-2.5 text-[16px] font-semibold text-ink transition-colors group-hover:text-brand">{p.name}</h3>
        <p className="mt-2 line-clamp-2 text-[13px] leading-[1.8] text-ink-2">{p.summary}</p>
        <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12px]">
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-ink-3">{p.dnLabel ? "规格" : "口径"}</dt>
            <dd className="num line-clamp-1 text-right text-ink" title={p.dnLabel}>
              {p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <dt className="shrink-0 text-ink-3">{p.stiffness ? "环刚度" : p.pressure ? "压力" : "连接"}</dt>
            <dd className="num text-right text-ink">
              {p.stiffness
                ? p.stiffness.slice(0, 2).join(" / ")
                : p.pressure
                  ? p.pressure.slice(0, 2).join(" / ")
                  : p.connection[0]}
            </dd>
          </div>
        </dl>
        <span className="mt-auto inline-flex items-center gap-1 pt-4 text-[13px] text-brand">
          {photo ? "查看资料图与参数" : "查看规格参数"}
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </span>
      </div>
    </Link>
  );
}
