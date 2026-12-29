import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import PipeSection from "@/components/PipeSection";

export const metadata: Metadata = {
  title: "选型技术要点 · 使用条件 / 压力壁厚 / 环刚度 / 连接",
  description: "工程塑料管道选型时建议核对的技术要点：使用条件、压力与壁厚、结构壁与环刚度、连接与验收资料。江西惠洁管业官网技术资料说明。",
};

const directions = [
  {
    t: "先看使用条件",
    d: "先明确输送介质、温度、工作压力、敷设方式、埋深与地面荷载，再判断适合的管材系列。市政给水、建筑排水、电力护套与燃气等用途，关注点并不相同。",
  },
  {
    t: "压力与壁厚要一起看",
    d: "公称压力 PN、标准尺寸比 SDR 与壁厚相互关联，并可能随使用温度变化而折减。规格表中的数值是选型起点，最终等级应结合设计文件、产品标准与订货技术协议确定。",
  },
  {
    t: "环刚度要匹配埋地工况",
    d: "SN 等级用于描述埋地排水结构壁管的环刚度。等级选择与设计荷载、覆土深度、地下水位、回填材料及施工质量都有关，不宜只按“越高越好”简单判断。",
  },
  {
    t: "连接与验收按标准执行",
    d: "热熔对接、电熔连接、承插密封等工艺，应按对应产品标准、设备与材料工艺要求实施。连接参数、焊工能力与验收方法需按项目要求核对，本页不替代工艺评定或质量保证文件。",
  },
];

const tools = [
  { k: "建议准备的参数", v: "用途、公称口径或外径、压力等级或环刚度、材料、连接方式、数量，以及执行标准或设计要求。" },
  { k: "建议说明的工况", v: "输送介质与温度、敷设方式、埋深、地下水位、地面荷载、施工条件或其他特殊要求。" },
  { k: "可先查阅的资料", v: "产品中心的结构说明、规格表与选型指南。规格表仅作资料参考，版本、适用性和交货技术要求以合同约定为准。" },
  { k: "需由专业方确认的内容", v: "流量计算、水力工况、结构设计与施工方案由具备相应能力的单位确认。我们可协助整理资料与核对需求，但不替代设计单位结论。" },
];

export default function TechnologyPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "品质与技术", href: "/quality/" }, { label: "选型技术要点" }]} />
      <section className="border-b border-line bg-white">
        <div className="container-x grid gap-10 py-12 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <p className="eyebrow">TECHNICAL NOTES</p>
            <h1 className="h1 mt-3 text-ink">选型技术要点</h1>
            <p className="lead mt-5">
              选对管材，往往不是只对一张口径表。使用条件、压力与壁厚、埋地工况、连接与验收，
              每一项都需要在报价与设计确认阶段说清楚。
            </p>
            <p className="mt-4 max-w-2xl text-[13.5px] leading-[1.9] text-ink-2">
              以下内容是通用技术信息与资料使用说明，帮助你在询价前梳理需求，不构成研发能力、检测结论或工程质量承诺。
            </p>
          </div>
          <div className="md:col-span-5">
            <div className="rounded-xs border border-line bg-soft p-4">
              <PipeSection dn={400} en={23.5} sdr="SDR17" pn="PN1.0" className="w-full" />
              <p className="border-t border-line px-2 pt-3 text-[11px] leading-[1.8] text-ink-3">
                图纸示例：DN400、SDR17 对应理论壁厚约 23.5mm。该示例用于说明规格关系，实际供货技术条件以产品标准和合同为准。
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">选型前建议核对</p>
          <h2 className="h2 mt-2 text-ink">四个不能跳过的技术问题</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {directions.map((d, i) => (
              <div key={d.t} className="card p-6">
                <div className="flex items-center gap-3">
                  <span className="num text-[13px] font-semibold text-brand">0{i + 1}</span>
                  <h3 className="text-[16px] font-semibold text-ink">{d.t}</h3>
                </div>
                <p className="mt-3 text-[13px] leading-[1.9] text-ink-2">{d.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">资料与需求清单</p>
            <h2 className="h2 mt-2 text-ink">把问题带来，先把条件对清楚</h2>
            <p className="mt-4 text-[14px] leading-[1.9] text-ink-2">
              一份清楚的工况说明，比只报一个口径更有助于核对。我们准备了对应的资料入口与询价清单，方便你逐项确认。
            </p>
            <Link href="/contact/" className="btn-primary mt-6">
              提交选型需求
            </Link>
          </div>
          <div className="md:col-span-8">
            <div className="divide-y divide-line rounded-xs border border-line bg-white">
              {tools.map((t) => (
                <div key={t.k} className="grid gap-1 p-5 md:grid-cols-3">
                  <p className="text-[15px] font-semibold text-ink">{t.k}</p>
                  <p className="text-[13px] leading-relaxed text-ink-2 md:col-span-2">{t.v}</p>
                </div>
              ))}
            </div>
            <p className="mt-4 text-[12px] leading-relaxed text-ink-3">
              说明：本页为通用技术资料整理，不替代产品标准、设计文件、检测报告或双方合同。具体技术要求以对应产品标准、设计单位出具的设计文件及订货技术协议为准。
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
