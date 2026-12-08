import Link from "next/link";
import { Product } from "@/content/products";
import { materialColor } from "@/content/site";
import PipeRing from "./PipeRing";

export default function ProductCard({ p }: { p: Product }) {
  const color = materialColor[p.material] ?? "#12507F";
  return (
    <Link
      href={`/products/${p.slug}/`}
      className="card card-hover group relative flex flex-col overflow-hidden p-5"
    >
      <span aria-hidden className="absolute inset-x-0 top-0 h-[3px]" style={{ background: color }} />
      <div className="flex items-start justify-between">
        <PipeRing color={color} />
        <span className="tag !bg-brand-tint !text-brand">{p.material}</span>
      </div>
      <h3 className="mt-4 text-[16px] font-semibold text-ink transition-colors group-hover:text-brand">{p.name}</h3>
      <p className="mt-2 line-clamp-2 text-[13px] leading-[1.8] text-ink-2">{p.summary}</p>
      <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12px]">
        <div className="flex items-baseline justify-between gap-3">
          <dt className="shrink-0 text-ink-3">{p.dnLabel ? "规格" : "口径"}</dt>
          <dd className="num line-clamp-1 text-right text-ink" title={p.dnLabel}>{p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}</dd>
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
      <span className="mt-4 inline-flex items-center gap-1 text-[13px] text-brand">
        查看规格参数
        <span className="transition-transform group-hover:translate-x-1">→</span>
      </span>
    </Link>
  );
}