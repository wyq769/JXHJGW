import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import SpecBrowser from "@/components/SpecBrowser";
import {
  specDnRange,
  specEnRange,
  specGrades,
  specMaterials,
  specRows,
  specTotal,
} from "@/content/specIndex";

export const metadata: Metadata = {
  title: "按规格浏览 · 全站管材规格总表（材料/压力/外径/壁厚筛选）",
  description:
    "把惠洁管业全部系列的规格汇总成一张表，可按材料、压力等级或环刚度、外径 DN、壁厚 en 四个条件筛选，支持导出 CSV。",
};

export default function SpecsPage() {
  return (
    <>
      <Breadcrumb
        items={[{ label: "产品中心", href: "/products/" }, { label: "按规格浏览" }]}
        action={{ href: "/products/", label: "按系列浏览 →" }}
      />

      <section className="relative overflow-hidden bg-brand-dark">
        <div className="hero-mask absolute inset-0" />
        <div className="hero-grid absolute inset-0 opacity-50" />
        <div className="container-x relative py-12 md:py-16">
          <p className="eyebrow eyebrow-light">SPECIFICATION INDEX</p>
          <h1 className="h1 mt-3 text-white">按规格浏览</h1>
          <p className="mt-4 max-w-[720px] text-[14px] leading-[1.9] text-white/70">
            把 {specTotal} 条规格汇总成一张表：按材料、压力等级 / 环刚度、外径 DN、壁厚 en 四个条件筛选，
            点产品名进详情看完整规格表，也可直接导出 CSV 交给设计院或施工方。
          </p>
          <div className="mt-6 flex flex-wrap gap-2 text-[12px] text-white/70">
            <span className="rounded-xs border border-white/20 px-3 py-1">
              口径 / 外径 {specDnRange[0]}–{specDnRange[1]} mm
            </span>
            <span className="rounded-xs border border-white/20 px-3 py-1">
              壁厚 {specEnRange[0]}–{specEnRange[1]} mm
            </span>
            <span className="rounded-xs border border-white/20 px-3 py-1">{specMaterials.length} 种材料</span>
            <span className="rounded-xs border border-white/20 px-3 py-1">{specGrades.length} 个压力 / 刚度等级</span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SpecBrowser
            rows={specRows}
            materials={specMaterials}
            grades={specGrades}
            dnRange={specDnRange}
            enRange={specEnRange}
          />
        </div>
      </section>

      <section className="border-t border-line bg-soft">
        <div className="container-x flex flex-wrap items-center justify-between gap-4 py-8">
          <p className="text-[13px] leading-[1.8] text-ink-2">
            没找到覆盖所需口径的在列产品？把用途、管径、压力或埋深、连接方式与数量发给我们，我们可以先协助核对下一步需要确认的条件。
          </p>
          <div className="flex gap-3">
            <Link href="/contact/" className="btn btn-accent">获取报价 →</Link>
            <Link href="/products/" className="btn btn-outline">按系列浏览</Link>
          </div>
        </div>
      </section>
    </>
  );
}
