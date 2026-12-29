import type { Metadata } from "next";
import Link from "next/link";
import AboutShowcase from "@/components/AboutShowcase";
import Breadcrumb from "@/components/Breadcrumb";
import { categories, products } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "关于我们 · 江西惠洁管业科技有限公司",
  description:
    "江西惠洁管业科技有限公司成立于 2023 年 3 月，位于江西省九江市永修县云山经济开发区，围绕塑料管道产品提供规格选型与供货服务。",
};

const basic = [
  { k: "公司名称", v: site.name },
  { k: "统一社会信用代码", v: "91360425MAC95K05X0" },
  { k: "法定代表人", v: "刘华成" },
  { k: "注册资本", v: "贰仟捌佰万元整（2800 万元）" },
  { k: "成立日期", v: "2023 年 03 月 03 日" },
  { k: "注册地址", v: "江西省九江市永修县云山经济开发区荣祺大道南侧江西华大厂区 5 号车间" },
  { k: "经营范围", v: "塑料制品制造；新材料技术研发；工程塑料及合成树脂制造；塑料制品销售；合成材料制造与销售（不含危险化学品）。以营业执照登记为准。" },
];

const principles = [
  {
    no: "01",
    title: "先说用途和工况",
    desc: "给水、排水、电力通讯、燃气或建筑配套，对应的材料与结构不同。先把介质、压力和敷设条件说明白，才能缩小选型范围。",
  },
  {
    no: "02",
    title: "再把规格对到标准",
    desc: "口径、壁厚、SDR、压力等级或环刚度、连接方式和标准版本，彼此关联。官网把可查的参数放在一起，方便设计和采购逐项对照。",
  },
  {
    no: "03",
    title: "最后确认供货边界",
    desc: "供货长度、数量、交货地点、验收资料和交期，需要在报价和合同阶段逐项核对，避免把参考数据当成最终供货承诺。",
  },
  {
    no: "04",
    title: "把不确定的事写清楚",
    desc: "需要另行核定的参数、文件和特殊规格，以双方确认的技术协议为准。我们更愿意在合作前把问题说明白，而不是留到交付时再解释。",
  },
];

export default function AboutPage() {
  const dnMin = Math.min(...products.filter((p) => p.dnRange[0] >= 16).map((p) => p.dnRange[0]));
  const dnMax = Math.max(...products.map((p) => p.dnRange[1]));
  return (
    <>
      <Breadcrumb items={[{ label: "关于我们" }]} />

      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div aria-hidden className="absolute -right-20 -top-24 h-96 w-96 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="container-x relative py-14 md:py-20">
          <div className="grid gap-10 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">ABOUT HUIJIE · JIANGXI</p>
              <h1 className="h1 mt-4 text-white">关于惠洁</h1>
              <p className="mt-5 max-w-3xl text-[15px] leading-[1.95] text-white/75 md:text-[16px]">
                江西惠洁管业科技有限公司，聚焦给水、排水排污、检查井配套、电力通讯与燃气五大产品系列。
                我们希望用清晰的规格、坦诚的边界和顺畅的沟通，让每一次管道选型更有依据。
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">ESTABLISHED</p>
              <p className="num mt-1 text-[56px] font-semibold leading-none text-white/90 md:text-[68px]">2023</p>
              <p className="mt-2 text-[12px] text-white/50">江西 · 九江 · 永修</p>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-white/10 bg-white/10 md:grid-cols-4">
            {[
              { k: "注册成立", v: "2023.03.03" },
              { k: "在列产品", v: `${products.length} 款` },
              { k: "产品系列", v: `${categories.length} 大系列` },
              { k: "在列口径覆盖", v: `DN${dnMin}–${dnMax}` },
            ].map((item) => (
              <div key={item.k} className="bg-brand-dark/75 px-5 py-4 backdrop-blur">
                <p className="text-[11px] text-white/45">{item.k}</p>
                <p className="num mt-1 text-[19px] font-semibold text-white">{item.v}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-12 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">公司简介</p>
            <h2 className="h2 mt-2 text-ink">让每一根管道的选择，都有据可查</h2>
            <div className="prose-cn mt-5">
              <p>
                {site.name}成立于 2023 年 3 月，注册于江西省九江市永修县云山经济开发区，注册资本 2800 万元。
                公司经营范围覆盖塑料制品制造、新材料技术研发、工程塑料及合成树脂制造与销售。
              </p>
              <p>
                围绕项目采购常用的管道产品，官网整理了 {categories.length} 大系列、{products.length} 款在列产品，
                从材质、口径范围、压力等级或环刚度、连接方式到规格表，尽量把设计和采购需要核对的信息集中呈现。
              </p>
              <p>
                管道是隐蔽工程的一部分，材料选错、规格不清或文件要求漏项，后续沟通成本往往更高。
                 所以我们把「先把用途和规格说清楚」作为官网资料整理的起点：您可以先按产品资料与系列找产品，也可以按用途、口径和规格总表逐项筛选。
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              {[
                { k: "主体名称", v: "江西惠洁管业" },
                { k: "核心产品", v: "塑料管道及配套" },
                { k: "服务对象", v: "工程采购与项目配套" },
              ].map((item) => (
                <div key={item.k} className="rounded-xs border border-line bg-white p-4">
                  <p className="text-[12px] text-ink-3">{item.k}</p>
                  <p className="mt-1 text-[14px] font-semibold text-ink">{item.v}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="md:col-span-5">
            <div className="rounded-xs border border-line bg-soft p-6 md:p-7">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-ink">工商登记信息</h3>
                <span className="rounded-full border border-brand/15 bg-white px-2.5 py-1 text-[11px] text-brand">营业执照整理</span>
              </div>
              <dl className="mt-5 space-y-3.5 text-[13px]">
                {basic.map((item) => (
                  <div key={item.k} className="flex gap-3 border-b border-line/70 pb-3.5 last:border-0 last:pb-0">
                    <dt className="w-[84px] shrink-0 text-ink-3">{item.k}</dt>
                    <dd className="min-w-0 flex-1 leading-[1.8] text-ink">{item.v}</dd>
                  </div>
                ))}
              </dl>
              <p className="mt-5 border-t border-line pt-4 text-[11px] leading-[1.8] text-ink-3">
                登记信息据营业执照整理，如登记事项发生变化，以市场监督管理部门最新登记为准。
                来访与联系地址请以联系我们页面公布的信息为准。
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line bg-white py-12 md:py-16">
        <div className="container-x">
          <div className="mb-7 flex flex-col gap-3 md:mb-9 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">厂区与车间</p>
              <h2 className="mt-2 text-[26px] font-bold tracking-tight text-ink md:text-[34px]">走进惠洁</h2>
            </div>
            <p className="max-w-md text-[13px] leading-[1.8] text-ink-2 md:text-right">
              点击卡片查看大图与说明。「厂区全景」「挤出车间」为导览示意，非实景照片。
            </p>
          </div>
          <AboutShowcase />
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x">
          <p className="eyebrow">合作方法</p>
          <h2 className="h2 mt-2 text-ink">选型之前，先问清楚四件事</h2>
          <p className="mt-4 max-w-2xl text-[14px] leading-[1.9] text-ink-2">
            下面是我们建议在询价和下单前一起确认的内容，也是官网整理产品资料的逻辑。
          </p>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {principles.map((item) => (
              <div key={item.no} className="relative rounded-xs border border-line bg-white p-6 transition-shadow hover:shadow-[0_14px_35px_-26px_rgba(11,53,87,0.6)]">
                <span className="num text-[13px] font-semibold text-brand">STEP {item.no}</span>
                <h3 className="mt-2 text-[17px] font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-[13.5px] leading-[1.9] text-ink-2">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-8 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">网站主体说明</p>
            <h2 className="h2 mt-2 text-ink">本网站展示与服务的主体</h2>
          </div>
          <div className="md:col-span-8">
            <div className="rounded-xs border-l-2 border-brand bg-soft p-6 text-[14px] leading-[1.95] text-ink-2">
              <p>
                本网站所列产品系列、规格资料、企业登记信息与联系方式，均以{site.name}为展示与服务主体。
              </p>
              <p className="mt-3">
                网站中的规格数据用于选型参考。具体材质、尺寸、性能指标、供货范围、检验文件与交付安排，
                请以双方最终确认的合同、技术协议及对应产品标准为准。
              </p>
            </div>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/contact/" className="btn-primary">联系我们</Link>
              <Link href="/products/" className="btn-outline">查看产品</Link>
              <Link href="/quality/" className="btn-outline">品质与标准</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
