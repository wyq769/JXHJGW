import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import NewsList from "@/components/NewsList";
import { news } from "@/content/news";

export const metadata: Metadata = {
  title: "选型指南 · 标准解读与采购核对",
  description:
    "围绕 PE 给水管、HDPE 结构壁管、电力护套管、塑料检查井与燃气管的选型要点、标准常识和到货核对清单。内容仅供采购与技术沟通参考。",
};

export default function NewsPage() {
  const newsSorted = [...news].sort((a, b) => b.date.localeCompare(a.date));
  return (
    <>
      <Breadcrumb items={[{ label: "关于我们", href: "/about/" }, { label: "选型指南" }]} />
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="container-x relative py-14 md:py-20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">SELECTION NOTES</p>
          <h1 className="h1 mt-3 text-white">选型指南</h1>
          <p className="lead mt-5 max-w-3xl text-white/70">
            标准怎么看、工况怎么问、到货怎么核对。这里整理了工程管道采购沟通中的常见问题，
            帮助你更有条理地准备需求。具体选型与验收以设计文件、现行标准和合同技术协议为准。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <NewsList items={newsSorted} />

          <div className="mt-8 flex flex-col gap-3 rounded-xs border border-line bg-soft p-5 text-[12.5px] leading-[1.9] text-ink-2 md:flex-row md:items-center md:justify-between">
            <p>以上内容为一般性选型与采购沟通提示，不替代设计单位、检测机构或施工单位出具的正式文件。</p>
            <Link href="/quality/" className="shrink-0 font-medium text-brand hover:underline">查看标准与检验项目参考 →</Link>
          </div>
        </div>
      </section>
    </>
  );
}
