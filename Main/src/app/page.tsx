import type { Metadata } from "next";
import Link from "next/link";
import BoreChart from "@/components/BoreChart";
import CaseCard from "@/components/CaseCard";
import PipeSection from "@/components/PipeSection";
import ProductCard from "@/components/ProductCard";
import QuickFinder from "@/components/QuickFinder";
import Reveal from "@/components/Reveal";
import SectionHeading from "@/components/SectionHeading";
import WallSection from "@/components/WallSection";
import { cases } from "@/content/cases";
import { news } from "@/content/news";
import { categories, products } from "@/content/products";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: { absolute: "江西惠洁管业科技有限公司｜工程塑料管道选型与规格资料" },
  description:
    "江西惠洁管业科技有限公司官网。围绕给水、排水排污、检查井与配套、电力通讯、燃气五大系列，提供管材产品、规格参数、选型工具与工程案例参考。",
};

const dnMax = Math.max(...products.map((product) => product.dnRange[1]));
const dnMin = Math.min(...products.filter((product) => product.dnRange[0] >= 16).map((product) => product.dnRange[0]));
const standardCount = new Set(products.map((product) => product.standard)).size;

const hot = ["pe-water-pipe", "hdpe-double-wall-corrugated", "mpp-power-pipe", "pe-gas-pipe"]
  .map((slug) => products.find((product) => product.slug === slug))
  .filter((product): product is (typeof products)[number] => Boolean(product));

const categoryNotes: Record<string, string> = {
  "water-supply": "给水与市政输配",
  drainage: "雨污水与埋地排水",
  inspection: "井体、井筒与配套",
  "power-telecom": "埋地电力与通信",
  gas: "埋地燃气输配",
};

const scenarios = [
  {
    no: "01",
    title: "市政给水与园区供水",
    desc: "从给水管材到配套管件，关注公称压力、口径、连接方式与敷设条件。",
    href: "/products/#water-supply",
    link: "查看给水系列",
    tags: ["PE100 给水管", "钢丝网骨架复合管"],
  },
  {
    no: "02",
    title: "雨污排水与检查井配套",
    desc: "按埋深、地面荷载与回填条件核对环刚度，并把井体、井筒和盖座一起选。",
    href: "/products/#drainage",
    link: "查看排水排污系列",
    tags: ["HDPE 双壁波纹管", "PP-HM 波纹管", "塑料检查井"],
  },
  {
    no: "03",
    title: "电力与通信埋地管网",
    desc: "区分非开挖电力排管、站内护套与多孔通信管道，按设计要求选等级与连接。",
    href: "/products/#power-telecom",
    link: "查看电力通讯系列",
    tags: ["MPP 电力护套管", "七孔梅花管"],
  },
  {
    no: "04",
    title: "埋地燃气输配",
    desc: "核对专用标准、SDR 与压力等级、连接方式，以及项目要求的质量文件。",
    href: "/products/#gas",
    link: "查看燃气系列",
    tags: ["PE100 燃气管材"],
  },
];

const principles = [
  {
    no: "A",
    title: "先问工况",
    desc: "用途、介质、埋设环境与设计条件，是选型的前置信息。",
  },
  {
    no: "B",
    title: "再对参数",
    desc: "把口径、壁厚、压力或环刚度、连接方式放在同一套标准口径下核对。",
  },
  {
    no: "C",
    title: "最后落合同",
    desc: "价格、交期、运输、检验文件与验收边界，以双方确认的合同或技术协议为准。",
  },
];

export default function Home() {
  const guides = [...news].sort((a, b) => b.date.localeCompare(a.date)).slice(0, 3);

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <span aria-hidden className="corner-mark left-4 top-4 border-l border-t md:left-8 md:top-8" />
        <span aria-hidden className="corner-mark right-4 top-4 border-r border-t md:right-8 md:top-8" />
        <div aria-hidden className="absolute -left-44 -top-20 h-[460px] w-[460px] rounded-full bg-[#1E6FA8]/25 blur-[130px]" />
        <div aria-hidden className="absolute -right-32 top-24 h-96 w-96 rounded-full bg-[#1E6FA8]/15 blur-[100px]" />

        <div className="container-x relative pb-36 pt-14 md:pb-44 md:pt-20">
          <div className="grid gap-12 md:grid-cols-12 md:items-center">
            <div className="anim-in md:col-span-7">
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/50">
                <span className="h-[2px] w-8 bg-accent" />
                JIANGXI HUIJIE · 工程塑料管道
              </p>
              <h1 className="mt-6 text-[38px] font-bold leading-[1.12] tracking-tight text-white md:text-[62px] md:leading-[1.08]">
                把管材选对，
                <span className="mt-2 block bg-gradient-to-r from-[#c7e1f6] via-white to-[#8FC0E8] bg-clip-text text-transparent">把参数说清。</span>
              </h1>
              <p className="mt-6 max-w-xl text-[15px] leading-[1.95] text-white/70 md:text-[16px]">
                从给水、排水排污到检查井、电力通讯与燃气，
                用统一的产品资料、规格表与工程图谱，
                帮助你把需求、参数和报价衔接起来。
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a href="#quick-finder" className="btn-accent px-6">按工况快速选型 <span aria-hidden>↓</span></a>
                <Link href="/products/" className="btn-ghost px-6">浏览产品中心</Link>
                <a href={`tel:${site.phone}`} className="ml-1 inline-flex items-center gap-2 text-[13px] text-white/65 transition-colors hover:text-white">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z" /></svg>
                  </span>
                  销售热线 <span className="num text-[15px] font-semibold text-white">{site.phoneDisplay}</span>
                </a>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-5 gap-y-2 text-[12px] text-white/45">
                {categories.map((category) => (
                  <span key={category.slug} className="inline-flex items-center gap-1.5"><span className="h-1 w-1 rounded-full bg-[#8FC0E8]" />{category.name}</span>
                ))}
              </div>
            </div>

            <div className="relative md:col-span-5">
              <div className="glow-brand relative rounded-xs border border-white/10 bg-white/[0.055] p-4 backdrop-blur-sm md:p-5">
                <div className="flex items-center justify-between px-1 pb-3 text-[10px] uppercase tracking-[0.18em] text-white/40">
                  <span>SPECIMEN / 规格示例</span>
                  <span className="num">PE100 · DN315</span>
                </div>
                <div className="rounded-[2px] border border-white/[0.06] bg-[#082a46]/50 p-1">
                  <PipeSection dn={315} en={18.7} sdr="SDR17" pn="PN1.0" className="w-full" />
                </div>
                <div className="mt-3 flex flex-wrap items-center justify-between gap-2 px-1">
                  <span className="text-[11px] leading-[1.7] text-white/55">PE100 给水管 · SDR17 · PN1.0</span>
                  <Link href="/products/pe-water-pipe/" className="text-[12px] font-medium text-[#9ecbf0] hover:underline">查看规格表 →</Link>
                </div>
                <div aria-hidden className="absolute -bottom-20 -left-4 hidden rounded-xs border border-white/10 bg-[#0e4167] px-4 py-3 shadow-xl md:block">
                  <p className="text-[10px] uppercase tracking-[0.16em] text-white/40">SELECTION FILE</p>
                  <p className="num mt-1 text-[20px] font-semibold text-white">{products.length}<span className="ml-1 text-[12px] font-normal text-white/55">款在列产品</span></p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="quick-finder" className="relative z-20 -mt-20 scroll-mt-28 md:-mt-24">
        <div className="container-x">
          <div className="overflow-hidden rounded-xs border border-line bg-white shadow-[0_24px_70px_-38px_rgba(11,53,87,0.55)]">
            <div className="flex flex-col gap-3 border-b border-line bg-[#f8fafc] px-5 py-4 sm:flex-row sm:items-center sm:justify-between md:px-7">
              <div className="flex items-center gap-3">
                <span className="shrink-0 whitespace-nowrap rounded-full bg-brand px-2.5 py-1 text-[11px] font-medium text-white">选型助手</span>
                <p className="text-[13px] text-ink-2">不知道从哪一款看起？先选择用途，再输入设计口径。</p>
              </div>
              <Link href="/products/specs/" className="shrink-0 text-[12.5px] font-medium text-brand hover:underline">也可以直接查规格总表 →</Link>
            </div>
            <QuickFinder />
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white py-8 md:py-10">
        <div className="container-x">
          <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-xs border border-line bg-line md:grid-cols-4">
            {[
              { k: `${categories.length}`, u: "大产品系列", d: "给水 / 排水 / 检查井 / 电力通讯 / 燃气" },
              { k: `${products.length}`, u: "款在列产品", d: "统一资料结构与规格入口" },
              { k: `DN${dnMin}–${dnMax}`, u: "在列口径范围", d: "覆盖盘管、直管与结构壁管" },
              { k: `${standardCount}`, u: "项标准索引", d: "按产品对应执行标准整理" },
            ].map((item) => (
              <div key={item.u} className="bg-white px-5 py-5 md:px-6">
                <dt className="text-[11px] text-ink-3">{item.u}</dt>
                <dd className="num mt-1 text-[28px] font-semibold leading-tight tracking-tight text-brand">{item.k}</dd>
                <p className="mt-1.5 text-[11.5px] leading-[1.7] text-ink-3">{item.d}</p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-12 md:items-center md:gap-14">
          <Reveal className="md:col-span-6">
            <div className="relative overflow-hidden rounded-xs bg-brand-dark p-6 text-white md:p-9">
              <div className="absolute inset-0 hero-mask" />
              <div className="absolute inset-0 hero-grid opacity-30" />
              <div aria-hidden className="absolute -bottom-24 -right-20 h-72 w-72 rounded-full bg-[#1E6FA8]/30 blur-3xl" />
              <div className="relative">
                <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.2em] text-white/40">
                  <span>HUIJIE / MATERIAL MATRIX</span>
                  <span className="num">EST. {site.founded}</span>
                </div>
                <div aria-hidden className="relative mx-auto my-8 flex h-[248px] w-[248px] items-center justify-center sm:h-[280px] sm:w-[280px]">
                  <div className="absolute inset-0 rounded-full border border-white/10" />
                  <div className="absolute inset-4 rounded-full border border-dashed border-white/15" />
                  <div className="absolute inset-[38px] rounded-full bg-[conic-gradient(from_220deg,#6fb8e8,#1E6FA8_34%,#0B3557_62%,#2b7db3_82%,#6fb8e8)] shadow-[0_0_55px_rgba(62,147,208,0.24)] sm:inset-[44px]" />
                  <div className="absolute inset-[64px] rounded-full border border-white/25 bg-[#0c3a5e] shadow-[inset_0_0_24px_rgba(4,24,41,0.7)] sm:inset-[74px]" />
                  <div className="absolute inset-[92px] rounded-full bg-gradient-to-br from-white to-[#d9e9f6] shadow-[inset_0_2px_12px_rgba(11,53,87,0.35)] sm:inset-[106px]" />
                  <div className="relative z-10 text-center text-brand-dark">
                    <span className="block text-[10px] font-medium tracking-[0.18em] text-brand/60">EXAMPLE</span>
                    <span className="num mt-1 block text-[26px] font-semibold leading-none text-brand-dark">DN315</span>
                    <span className="mt-1 block text-[11px] text-brand-dark/65">PE100 · SDR17</span>
                  </div>
                  <span className="absolute left-0 top-1/2 -translate-y-8 text-[10px] tracking-[0.12em] text-white/45">材质 MATERIAL</span>
                  <span className="absolute right-0 top-5 text-[10px] tracking-[0.12em] text-white/45">结构 STRUCTURE</span>
                  <span className="absolute bottom-5 right-2 text-[10px] tracking-[0.12em] text-white/45">标准 STANDARD</span>
                </div>
                <div className="grid grid-cols-3 gap-3 border-t border-white/10 pt-5 text-center">
                  <div><p className="num text-[24px] font-semibold">5</p><p className="mt-1 text-[11px] text-white/45">产品系列</p></div>
                  <div className="border-x border-white/10"><p className="num text-[24px] font-semibold">18</p><p className="mt-1 text-[11px] text-white/45">在列产品</p></div>
                  <div><p className="num text-[24px] font-semibold">1</p><p className="mt-1 text-[11px] text-white/45">统一资料口径</p></div>
                </div>
                <p className="mt-4 text-[11px] leading-[1.8] text-white/40">图示为管材剖面与资料结构示意，具体规格以对应产品页及合同技术协议为准。</p>
              </div>
            </div>
          </Reveal>

          <div className="md:col-span-6">
            <p className="eyebrow">走进惠洁</p>
            <h2 className="h2 mt-2 text-ink">一家江西本土管业公司的<br className="hidden sm:block" />清晰表达</h2>
            <p className="mt-5 text-[14.5px] leading-[1.95] text-ink-2">
              {site.name}位于江西省九江市永修县。我们围绕工程管道的真实使用场景，
              把分散的材质、规格、连接方式和标准索引整理成可查阅的产品资料，
              让客户在询价前就能把需求建立在一个共同的语言上。
            </p>
            <div className="mt-7 space-y-4">
              {principles.map((item) => (
                <div key={item.no} className="flex gap-4 border-b border-line pb-4 last:border-0">
                  <span className="num flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-tint text-[13px] font-semibold text-brand">{item.no}</span>
                  <div>
                    <h3 className="text-[15px] font-semibold text-ink">{item.title}</h3>
                    <p className="mt-1 text-[13px] leading-[1.85] text-ink-2">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/about/" className="btn-primary">了解江西惠洁</Link>
              <Link href="/quality/" className="btn-outline">品质与标准</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-soft">
        <div className="container-x">
          <SectionHeading
            num="01"
            eyebrow="产品中心"
            title="按场景找产品，按规格做决定"
            desc="五大系列、18 款在列产品。每款产品都按统一结构呈现关键参数与规格表；产品资料图用于识别外观，选型以参数与合同为准。"
            moreHref="/products/"
            moreLabel="查看全部产品"
          />

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
            {categories.map((category, index) => {
              const count = products.filter((product) => product.category === category.slug).length;
              return (
                <Link key={category.slug} href={`/products/#${category.slug}`} className="card card-hover group flex flex-col p-5">
                  <div className="flex items-start justify-between">
                    <span className="num text-[12px] font-semibold text-brand/65">0{index + 1}</span>
                    <span className="text-[11px] text-ink-3">{count} 款</span>
                  </div>
                  <h3 className="mt-5 text-[17px] font-semibold text-ink transition-colors group-hover:text-brand">{category.name}</h3>
                  <p className="mt-1 text-[10.5px] uppercase tracking-[0.12em] text-ink-3">{category.en}</p>
                  <p className="mt-3 text-[12.5px] leading-[1.8] text-ink-2">{categoryNotes[category.slug] ?? category.desc}</p>
                  <span className="mt-auto pt-4 text-[12px] font-medium text-brand">查看系列 <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
                </Link>
              );
            })}
          </div>

          <div className="mt-12 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="eyebrow">热选产品</p>
              <h3 className="mt-2 text-[22px] font-semibold tracking-tight text-ink md:text-[26px]">从常用系列开始了解</h3>
            </div>
            <Link href="/products/specs/" className="text-[13px] font-medium text-brand hover:underline">进入规格总表筛选 →</Link>
          </div>
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {hot.map((product) => (
              <ProductCard key={product.slug} p={product} />
            ))}
          </div>
        </div>
      </section>

      <section className="section relative overflow-hidden bg-brand-dark text-white">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-25" />
        <div className="container-x relative">
          <SectionHeading
            light
            num="02"
            eyebrow="规格工具"
            title="不只看外观，更要看懂口径与管壁"
            desc="从公称口径谱到结构壁剖面，把选型时容易忽略的尺寸关系画出来。以下为资料工具与结构示意，具体规格以产品页和合同为准。"
            moreHref="/products/specs/"
            moreLabel="打开规格总表"
          />

          <Reveal className="rounded-xs border border-white/10 bg-white p-5 text-ink shadow-[0_30px_80px_-50px_rgba(0,0,0,0.8)] md:p-8">
            <div className="flex flex-col gap-2 border-b border-line pb-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-[11px] uppercase tracking-[0.18em] text-brand/70">BORE RANGE</p>
                <h3 className="mt-1 text-[19px] font-semibold text-ink">公称口径谱 · DN{dnMin}–DN{dnMax}</h3>
              </div>
              <p className="text-[12px] text-ink-3">点击或悬停圆点，查看覆盖该口径的在列产品</p>
            </div>
            <div className="mt-5">
              <BoreChart />
            </div>
          </Reveal>

          <Reveal className="mt-5 grid gap-5 rounded-xs border border-white/10 bg-white p-5 text-ink md:grid-cols-12 md:items-center md:p-8">
            <div className="md:col-span-8">
              <div className="flex flex-wrap items-center gap-3">
                <p className="text-[11px] uppercase tracking-[0.18em] text-brand/70">WALL STRUCTURE</p>
                <span className="rounded-full bg-brand-tint px-2.5 py-1 text-[11px] text-brand">结构壁示意</span>
              </div>
              <h3 className="mt-2 text-[19px] font-semibold text-ink">同是波纹管，先看懂壁结构</h3>
              <div className="mt-3">
                <WallSection />
              </div>
            </div>
            <div className="border-t border-line pt-5 md:col-span-4 md:border-l md:border-t-0 md:pl-7 md:pt-0">
              <p className="text-[11px] uppercase tracking-[0.18em] text-brand/70">HOW TO READ</p>
              <p className="mt-3 text-[14px] leading-[1.95] text-ink-2">
                结构壁管的性能与壁结构、原料、环刚度等级和施工条件都有关系。
                规格表给出可核对的尺寸与等级，设计与施工方案则决定具体工况下的适配性。
              </p>
              <Link href="/products/hdpe-double-wall-corrugated/" className="mt-4 inline-flex text-[13px] font-medium text-brand hover:underline">查看 HDPE 双壁波纹管规格 →</Link>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <SectionHeading
            num="03"
            eyebrow="应用场景"
            title="先想清楚用在哪里，再确定选什么"
            desc="不同工程位置面对的压力、外荷载、接口与验收要求不同。以下从常见场景梳理选型关注点。"
            moreHref="/products/"
            moreLabel="按产品系列浏览"
          />
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {scenarios.map((item) => (
              <Link key={item.no} href={item.href} className="card card-hover group flex flex-col p-6">
                <div className="flex items-center justify-between">
                  <span className="num text-[34px] font-semibold leading-none text-brand/15 transition-colors group-hover:text-brand/30">{item.no}</span>
                  <span aria-hidden className="flex h-8 w-8 items-center justify-center rounded-full border border-line text-[13px] text-ink-3 transition-colors group-hover:border-brand group-hover:text-brand">↗</span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold leading-snug text-ink transition-colors group-hover:text-brand">{item.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.9] text-ink-2">{item.desc}</p>
                <div className="mt-4 flex flex-wrap gap-1.5">
                  {item.tags.map((tag) => (
                    <span key={tag} className="rounded-full bg-soft px-2.5 py-1 text-[11px] text-ink-3">{tag}</span>
                  ))}
                </div>
                <span className="mt-auto pt-5 text-[12.5px] font-medium text-brand">{item.link} <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span></span>
              </Link>
            ))}
          </div>
          <div className="mt-5 flex flex-col items-start justify-between gap-3 rounded-xs border border-brand/15 bg-brand-tint px-5 py-4 text-[13px] leading-[1.8] text-ink-2 sm:flex-row sm:items-center">
            <p>工程条件差异较大，页面场景仅供初步归类。涉及设计选型时，请以设计文件和现行标准为准。</p>
            <Link href="/service/" className="shrink-0 font-medium text-brand hover:underline">查看服务支持 →</Link>
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-soft">
        <div className="container-x">
          <SectionHeading
            num="04"
            eyebrow="工程案例"
            title="从实际项目，看产品如何进入现场"
            desc="记录项目地点、供货内容与现场影像，作为类似工程的参考。项目具体范围与要求以实际合同为准。"
            moreHref="/cases/"
            moreLabel="查看全部案例"
          />
          <div className="grid gap-5 md:grid-cols-3">
            {cases.slice(0, 3).map((item) => (
              <CaseCard key={item.slug} item={item} />
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">选型指南</p>
            <h2 className="h2 mt-2 text-ink">把采购沟通的功课，做在前面</h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.9] text-ink-2">
              读标准、看工况、核对到货文件。我们不堆砌未经核实的公司动态，只整理能帮助你做判断的选型与采购常识。
            </p>
            <Link href="/news/" className="btn-outline mt-6">查看全部指南</Link>
          </div>
          <div className="md:col-span-8">
            <div className="border-t border-line">
              {guides.map((guide, index) => (
                <Link key={guide.slug} href={`/news/${guide.slug}/`} className="group grid gap-3 border-b border-line py-5 md:grid-cols-12 md:items-start">
                  <div className="md:col-span-3">
                    <p className="num text-[12px] tracking-[0.08em] text-ink-3">{String(index + 1).padStart(2, "0")} / {guide.date}</p>
                    <p className="mt-2 inline-flex rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-medium text-brand">{guide.category}</p>
                  </div>
                  <div className="md:col-span-9">
                    <h3 className="text-[16px] font-semibold leading-[1.65] text-ink transition-colors group-hover:text-brand">{guide.title}</h3>
                    <p className="mt-1.5 line-clamp-2 text-[13px] leading-[1.85] text-ink-2">{guide.summary}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[12.5px] font-medium text-brand">阅读全文 <span aria-hidden className="transition-transform group-hover:translate-x-1">→</span></span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="overflow-hidden bg-brand-dark">
        <div className="container-x relative">
          <div className="relative overflow-hidden rounded-t-none border-x border-t border-white/10 bg-[linear-gradient(120deg,#0b3557_0%,#12507f_60%,#174b74_100%)] px-6 py-10 text-white md:px-10 md:py-12">
            <div aria-hidden className="absolute inset-0 hero-grid opacity-30" />
            <div aria-hidden className="absolute -right-10 -top-16 h-64 w-64 rounded-full bg-accent/25 blur-3xl" />
            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-[11px] uppercase tracking-[0.2em] text-white/45">START WITH YOUR CONDITIONS</p>
                <h2 className="mt-3 text-[25px] font-semibold leading-tight tracking-tight md:text-[34px]">把已知的工况发来，<br className="hidden sm:block" />我们把下一步说明白。</h2>
                <p className="mt-3 text-[13.5px] leading-[1.9] text-white/65">不确定型号也没关系。带上用途、口径、数量与到货地，先从能确认的信息开始。</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <Link href="/contact/" className="btn-accent px-6">整理询价需求</Link>
                <a href={`tel:${site.phone}`} className="btn-white px-6">致电 {site.phoneDisplay}</a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
