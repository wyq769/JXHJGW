import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import InquiryForm from "@/components/InquiryForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "服务支持 · 选型咨询 / 报价协作 / 交付沟通",
  description:
    "江西惠洁管业服务支持：围绕用途、口径、压力或环刚度、连接方式与数量整理需求，协助规格核对与报价，交付与验收要求以合同或技术协议约定为准。",
};

const support = [
  {
    k: "01",
    label: "选型前",
    title: "先把工况问清楚",
    d: "告诉我们介质、用途、敷设环境、工作压力或埋深、设计口径与连接方式。条件越完整，规格核对越高效。",
  },
  {
    k: "02",
    label: "报价时",
    title: "把规格与边界写明白",
    d: "报价对应材质、规格、压力等级或环刚度、连接方式、数量与交货要求。参数口径与标准版本需要提前核对。",
  },
  {
    k: "03",
    label: "交付前",
    title: "把文件要求列成清单",
    d: "需要哪些合格证、检验数据或标准文件，建议在合同或技术协议中明确名称、版本与有效期要求，按约定核对。",
  },
  {
    k: "04",
    label: "安装时",
    title: "按对应工艺组织施工",
    d: "不同管材连接方式不同。建议由施工方按现行规范编制工艺并做好记录；涉及管材与配套件的接口，提前核对尺寸体系。",
  },
];

const steps = [
  { t: "梳理需求", d: "用途、介质、工况、规格、数量与收货地", note: "越完整，越少反复" },
  { t: "核对规格", d: "确认材质、口径、压力或环刚度、连接方式", note: "以现行标准和双方确认口径为准" },
  { t: "报价与约定", d: "确认价格、交期、运输、验收与随货文件要求", note: "写入合同或技术协议" },
  { t: "交付与沟通", d: "按约定组织发货、随货资料及后续沟通", note: "具体以订单约定为准" },
];

const faq = [
  {
    q: "只有工程量和用途，还没确定具体型号，可以询价吗？",
    a: "可以先沟通。请提供用途、介质、设计口径或流量、工作压力、埋设条件、数量与期望到货时间。资料越具体，我们越容易协助整理需要进一步确认的技术条件；最终规格仍应由设计、使用或技术负责人确认。",
  },
  {
    q: "如何确认产品图片或样品是否与所选型号一致？",
    a: "产品页面已有的图片仅作外观或资料参考，不能替代材质、结构、尺寸和性能文件。询价时请以品名、规格、执行标准和订单约定为准，并要求书面确认对应关系。",
  },
  {
    q: "能否按项目要求提供检验报告或第三方检测？",
    a: "检验文件、检测项目和费用与具体产品、批次、标准及项目要求有关。请在询价时说明所需文件名称、用途、标准版本及提交时间，双方在合同或技术协议中确认是否可提供及具体安排。",
  },
  {
    q: "交期、库存和运输如何确认？",
    a: "不同规格的生产或备货安排不同，交期、是否有现货、运输方式与费用均以询价时实际确认及合同约定为准，本页面不作统一承诺。",
  },
  {
    q: "非标规格或清单外的产品可以沟通吗？",
    a: "可以先把清单发来核对。本网站当前仅展示部分在列产品；如清单包含其他材质、结构或标准，我们会先确认是否在可沟通范围内，再说明下一步需要补充的技术条件。",
  },
];

export default function ServicePage() {
  return (
    <>
      <Breadcrumb items={[{ label: "服务支持" }]} />

      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div aria-hidden className="absolute -right-32 -top-24 h-96 w-96 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="container-x relative py-14 md:py-20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">SERVICE &amp; SUPPORT</p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="h1 text-white">服务不是一句“随叫随到”</h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.95] text-white/75">
                而是把需求问清、把规格写明、把约定落到纸面。从选型沟通到交付协同，
                我们希望每一次询价都有明确的下一步，每一个参数都有可核对的依据。
              </p>
              <div className="mt-7 flex flex-wrap gap-3">
                <a href={`tel:${site.phone}`} className="btn-white">销售热线 {site.phoneDisplay}</a>
                <a href="#inquiry" className="rounded-xs border border-white/35 px-5 py-2.5 text-[14px] font-medium text-white transition-colors hover:bg-white/10">整理询价需求</a>
              </div>
            </div>
            <div className="md:col-span-4">
              <div className="rounded-xs border border-white/15 bg-white/[0.06] p-5 backdrop-blur-sm">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">SERVICE PRINCIPLE</p>
                <p className="mt-3 text-[22px] font-semibold leading-snug text-white">先确认参数，<br />再谈价格与交期。</p>
                <p className="mt-3 text-[12px] leading-[1.8] text-white/55">江西惠洁管业 · {site.name}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <p className="eyebrow">我们的协作方式</p>
          <h2 className="h2 mt-2 text-ink">四个环节，把沟通做实</h2>
          <p className="mt-4 max-w-3xl text-[14px] leading-[1.9] text-ink-2">
            我们不承诺无法验证的响应时间或供货条件，但会尽量把每个环节需要你确认的事项提前说明。
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {support.map((item) => (
              <div key={item.k} className="card group relative overflow-hidden p-6">
                <div className="flex items-center justify-between">
                  <span className="num text-[13px] font-semibold text-brand">{item.k}</span>
                  <span className="rounded-full bg-soft px-2.5 py-1 text-[11px] text-ink-3">{item.label}</span>
                </div>
                <h3 className="mt-5 text-[17px] font-semibold leading-snug text-ink">{item.title}</h3>
                <p className="mt-3 text-[13px] leading-[1.9] text-ink-2">{item.d}</p>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand transition-transform duration-300 group-hover:scale-x-100" />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-soft">
        <div className="container-x">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">合作流程</p>
              <h2 className="h2 mt-2 text-ink">从一条需求，到一份约定</h2>
            </div>
            <p className="max-w-md text-[13px] leading-[1.85] text-ink-2 md:text-right">报价、交期、运输、验收与随货文件的具体内容，以双方最终确认的合同或技术协议为准。</p>
          </div>
          <ol className="mt-8 grid gap-4 md:grid-cols-4">
            {steps.map((step, index) => (
              <li key={step.t} className="relative rounded-xs border border-line bg-white p-6">
                <span className="num flex h-10 w-10 items-center justify-center rounded-full bg-brand text-[14px] font-semibold text-white">0{index + 1}</span>
                <h3 className="mt-4 text-[16px] font-semibold text-ink">{step.t}</h3>
                <p className="mt-2 text-[13px] leading-[1.85] text-ink-2">{step.d}</p>
                <p className="mt-4 border-t border-line pt-3 text-[12px] text-ink-3">{step.note}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <p className="eyebrow">常见问题</p>
            <h2 className="h2 mt-2 text-ink">询价前，先看这五个问题</h2>
            <p className="mt-4 max-w-md text-[14px] leading-[1.9] text-ink-2">
              没有统一答案的工程问题，需要结合设计条件与合同要求判断。把已知条件整理得越完整，沟通越有针对性。
            </p>
            <Link href="/quality/" className="btn-outline mt-6">查看标准与检验项目参考</Link>
          </div>
          <div className="md:col-span-7">
            <div className="divide-y divide-line rounded-xs border border-line bg-white">
              {faq.map((item, index) => (
                <details key={item.q} className="group p-5 md:p-6" open={index === 0}>
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-[14px] font-semibold leading-[1.7] text-ink">
                    <span>{item.q}</span>
                    <span aria-hidden className="mt-[1px] flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-soft text-[16px] font-normal text-brand transition group-open:rotate-45">＋</span>
                  </summary>
                  <p className="mt-3 pr-6 text-[13px] leading-[1.95] text-ink-2">{item.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section id="inquiry" className="section border-t border-line bg-soft">
        <div className="container-x grid gap-8 md:grid-cols-12 md:items-start">
          <div className="md:col-span-4">
            <p className="eyebrow">整理需求</p>
            <h2 className="h2 mt-2 text-ink">把已知条件发来，下一步更清楚</h2>
            <p className="mt-4 text-[14px] leading-[1.9] text-ink-2">
              可以直接填写下方需求。未接入在线接收时，系统会生成可复制的询价单，不会显示为已发送；
              你也可以拨打销售热线，口头说明工况后再补充清单。
            </p>
            <a href={`tel:${site.phone}`} className="mt-5 inline-flex items-center gap-3 text-brand">
              <span className="flex h-11 w-11 items-center justify-center rounded-full border border-brand/20 bg-white">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6A19.79 19.79 0 0 1 2.12 4.18 2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.13.96.36 1.9.69 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.91.33 1.85.56 2.81.69A2 2 0 0 1 22 16.92z" /></svg>
              </span>
              <span><span className="block text-[11px] text-ink-3">销售热线 · {site.contactName}</span><span className="num block text-[20px] font-semibold">{site.phoneDisplay}</span></span>
            </a>
          </div>
          <div className="md:col-span-8">
            <div className="rounded-xs border border-line bg-white p-6 shadow-[0_20px_55px_-42px_rgba(11,53,87,0.65)] md:p-8">
              <h3 className="h3 text-ink">提交技术或商务需求</h3>
              <p className="mt-2 text-[13px] leading-[1.85] text-ink-2">带 * 为必填项；规格、数量与收货地可在补充说明中填写。</p>
              <div className="mt-6">
                <InquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
