import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { products } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "品质与标准 · 产品标准与检验项目参考",
  description:
    "查看江西惠洁管业在列产品涉及的产品标准与常见检验项目参考。具体标准版本、检验项目、组批与判定规则，以现行标准、合同技术协议及具备资质的检测机构报告为准。",
};

const points = [
  {
    t: "先核对标准与版本",
    d: "不同材质、结构和使用场景对应不同产品标准。选型时先核对产品名称、执行标准及年份版本，避免只比较口径或价格。",
  },
  {
    t: "把关键指标对到工况",
    d: "给水管关注公称压力、静液压与卫生性能要求；排水结构壁管关注环刚度、环柔性和冲击性能；燃气管、电力护套管还需对应专用标准。",
  },
  {
    t: "把连接与配套一起验收",
    d: "管材、管件、检查井及井盖等配套件应匹配合适的连接方式与尺寸体系。接口工艺、密封件和安装条件同样影响系统使用。",
  },
  {
    t: "把文件要求写进合同",
    d: "合格证、出厂检验数据、型式检验报告、卫生或资质文件等，建议在询价和合同中列明具体清单、版本与有效期要求，再到货核对。",
  },
];

const items = [
  { std: "GB/T 13663.2-2018", name: "PE 给水管材", test: "静液压、断裂伸长率、纵向回缩率、卫生性能等" },
  { std: "GB/T 19472.1-2019", name: "HDPE 双壁波纹管", test: "环刚度、环柔性、烘箱试验、落锤冲击等" },
  { std: "GB 15558.1-2015", name: "PE 燃气管材", test: "静液压、耐快速裂纹扩展、氧化诱导时间等" },
  { std: "DL/T 802.7-2010", name: "MPP 电力护套管", test: "环刚度、维卡软化温度、抗压扁平性能等" },
];

export default function QualityPage() {
  const stdList = Array.from(new Set(products.map((p) => p.standard)));
  return (
    <>
      <Breadcrumb items={[{ label: "品质与技术", href: "/quality/" }, { label: "品质与标准" }]} />

      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="container-x relative py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">QUALITY &amp; STANDARDS</p>
              <h1 className="h1 mt-4 text-white">品质与标准</h1>
              <p className="mt-5 max-w-3xl text-[15px] leading-[1.95] text-white/75 md:text-[16px]">
                管材铺在地下、埋在墙内，返工成本往往远高于材料本身。
                与其堆叠模糊的形容词，不如把执行标准、关键指标、检验项目和验收边界说清楚。
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">IN THIS SECTION</p>
              <p className="mt-2 text-[15px] leading-relaxed text-white/70">标准对照 / 指标解读 /<br />验收文件建议</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">选型与验收关注点</p>
          <h2 className="h2 mt-2 text-ink">先看标准，再看指标与文件</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {points.map((point, index) => (
              <div key={point.t} className="card p-6 md:p-7">
                <div className="flex items-start gap-4">
                  <span className="num flex h-10 w-10 shrink-0 items-center justify-center rounded-xs bg-brand-tint text-[14px] font-semibold text-brand">0{index + 1}</span>
                  <div>
                    <h3 className="text-[16px] font-semibold text-ink">{point.t}</h3>
                    <p className="mt-2 text-[13.5px] leading-[1.9] text-ink-2">{point.d}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x">
          <p className="eyebrow">检验项目参考</p>
          <h2 className="h2 mt-2 text-ink">主要产品与常见检验项目</h2>
          <p className="mt-4 max-w-3xl text-[14px] leading-[1.9] text-ink-2">
            下表为选型和到货核对时的常见项目参考，不等同于具体批次的出厂检验报告或型式检验结论。
          </p>
          <div className="mt-6 overflow-x-auto rounded-xs border border-line bg-white">
            <table className="spec-table">
              <thead>
                <tr>
                  <th>产品标准参考</th>
                  <th>对应产品</th>
                  <th>常见检验项目参考</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.std}>
                    <td className="num whitespace-nowrap">{item.std}</td>
                    <td>{item.name}</td>
                    <td className="whitespace-normal">{item.test}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-[12.5px] leading-relaxed text-ink-3">
            注：具体检验项目、组批规则与判定指标，以对应产品现行标准、合同技术协议及具备资质的检测机构报告为准。不同规格、材质或结构的产品，适用项目可能不同。
          </p>
        </div>
      </section>

      <section className="section border-t border-line">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">标准索引</p>
            <h2 className="h2 mt-2 text-ink">在列产品的标准索引</h2>
            <p className="mt-4 text-[14px] leading-[1.9] text-ink-2">
              以下标准随在列产品资料汇总，方便按标准检索。产品详情页同时列出材质、规格范围、连接方式和规格表；
              如项目采用其他标准版本或有专用技术条款，请在询价时注明。
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/products/specs/" className="btn-primary">查看规格总表</Link>
              <Link href="/products/" className="btn-outline">浏览全部产品</Link>
            </div>
          </div>
          <div className="md:col-span-7">
            <ul className="grid gap-2 sm:grid-cols-2">
              {stdList.map((standard) => (
                <li key={standard} className="num rounded-xs border border-line bg-soft px-4 py-3 text-[13px] text-ink-2">
                  {standard}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x">
          <div className="relative overflow-hidden rounded-xs bg-brand-dark px-6 py-8 text-white md:px-10 md:py-10">
            <div aria-hidden className="absolute inset-0 hero-grid opacity-35" />
            <div className="relative grid gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="eyebrow text-white/55">采购文件核对</p>
                <h2 className="mt-2 text-[24px] font-semibold tracking-tight md:text-[30px]">需要核对资质文件或具体检验要求？</h2>
                <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.9] text-white/70">
                  请把所需文件名称、用途、标准版本及有效期要求告诉我们，我们会按实际可提供的现有版本核对确认。
                  本页不将未核验的认证、荣誉或企业资质列为已取得事项。
                </p>
              </div>
              <div className="flex flex-wrap gap-3 md:col-span-4 md:justify-end">
                <a href={`tel:${site.phone}`} className="btn-white">致电 {site.phoneDisplay}</a>
                <Link href="/contact/" className="rounded-xs border border-white/35 px-5 py-2.5 text-center text-[14px] font-medium text-white transition-colors hover:bg-white/10">在线询价</Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
