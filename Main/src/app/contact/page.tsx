import type { Metadata } from "next";
import Breadcrumb from "@/components/Breadcrumb";
import InquiryForm from "@/components/InquiryForm";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "联系我们 · 销售热线 / 公司地址 / 在线询价",
  description: `${site.name}，销售热线 ${site.phoneDisplay}（${site.contactName}），服务时间 ${site.hours}，地址：${site.address}。`,
};

const channels = [
  { k: "销售热线", v: site.phoneDisplay, sub: `联系人：${site.contactName}`, href: `tel:${site.phone}`, action: "一键拨号" },
  { k: "服务时间", v: site.hours, sub: "非服务时间可先整理需求，工作时间再联系确认" },
  { k: "公司地址", v: site.addressShort, sub: site.address, href: `https://uri.amap.com/search?keyword=${encodeURIComponent(site.address)}`, action: "在地图应用中查看" },
];

export default function ContactPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "联系我们" }]} />

      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div aria-hidden className="absolute -right-24 top-0 h-80 w-80 rounded-full bg-brand-light/20 blur-3xl" />
        <div className="container-x relative py-14 md:py-20">
          <p className="text-[11px] uppercase tracking-[0.22em] text-white/45">CONTACT HUIJIE</p>
          <div className="mt-4 grid gap-8 md:grid-cols-12 md:items-end">
            <div className="md:col-span-8">
              <h1 className="h1 text-white">把工况说清楚，<br className="hidden sm:block" />报价才有依据</h1>
              <p className="mt-5 max-w-2xl text-[15px] leading-[1.95] text-white/75">
                产品选型、规格核对或项目询价，可以直接致电，也可以填写下方的需求表单。
                建议提前准备：用途、材质要求、口径、压力等级或环刚度、连接方式、数量和收货地。
              </p>
            </div>
            <div className="md:col-span-4 md:text-right">
              <a href={`tel:${site.phone}`} className="inline-flex flex-col rounded-xs border border-white/15 bg-white/[0.06] px-6 py-5 text-left backdrop-blur transition-colors hover:bg-white/10">
                <span className="text-[11px] uppercase tracking-[0.18em] text-white/45">SALES HOTLINE</span>
                <span className="num mt-1 text-[30px] font-semibold leading-tight text-white md:text-[34px]">{site.phoneDisplay}</span>
                <span className="mt-1 text-[12px] text-white/55">{site.hours}</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-x grid gap-px overflow-hidden md:grid-cols-3">
          {channels.map((channel) => (
            <div key={channel.k} className="relative px-1 py-7 md:border-l md:border-line md:px-7 md:first:border-l-0 md:first:pl-0">
              <p className="text-[12px] text-ink-3">{channel.k}</p>
              <p className={`mt-1.5 text-[18px] font-semibold text-ink ${channel.k === "销售热线" ? "num text-[24px] text-brand" : ""}`}>{channel.v}</p>
              <p className="mt-2 text-[12.5px] leading-[1.85] text-ink-2">{channel.sub}</p>
              {channel.href && (
                <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel={channel.href.startsWith("http") ? "noreferrer" : undefined} className="mt-3 inline-flex items-center gap-1 text-[12.5px] font-medium text-brand hover:underline">
                  {channel.action} <span aria-hidden>→</span>
                </a>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="section bg-soft">
        <div className="container-x grid gap-8 md:grid-cols-12 md:gap-10">
          <div className="md:col-span-7">
            <div className="rounded-xs border border-line bg-white p-6 shadow-[0_20px_55px_-42px_rgba(11,53,87,0.65)] md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="eyebrow">INQUIRY</p>
                  <h2 className="h3 mt-2 text-ink">在线询价与选型需求</h2>
                </div>
                <span className="rounded-full border border-brand/15 bg-brand-tint px-3 py-1 text-[11px] font-medium text-brand">建议填写规格与数量</span>
              </div>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.9] text-ink-2">
                填写后，如已接入在线接收将直接提交；未接入时会为您整理成一张可复制的询价单，请通过短信发送给联系人，或直接致电确认，不会显示为已发送。
              </p>
              <div className="mt-6">
                <InquiryForm />
              </div>
            </div>
          </div>

          <div className="space-y-4 md:col-span-5">
            <div className="relative overflow-hidden rounded-xs bg-brand-dark p-6 text-white md:p-7">
              <div aria-hidden className="absolute inset-0 hero-grid opacity-30" />
              <div className="relative">
                <p className="text-[11px] uppercase tracking-[0.18em] text-white/40">DIRECT CALL</p>
                <h3 className="mt-2 text-[20px] font-semibold">直接联系销售</h3>
                <p className="mt-2 text-[13px] leading-[1.85] text-white/65">
                  适合已明确产品型号、需要尽快确认交期，或希望口头说明工况的项目。
                </p>
                <a href={`tel:${site.phone}`} className="mt-5 block rounded-xs border border-white/15 bg-white/[0.06] px-4 py-4 transition-colors hover:bg-white/[0.1]">
                  <span className="text-[11px] text-white/45">销售热线 · {site.contactName}</span>
                  <span className="num mt-1 block text-[27px] font-semibold tracking-wide">{site.phoneDisplay}</span>
                </a>
                <dl className="mt-5 space-y-3 text-[12.5px] text-white/70">
                  <div className="flex gap-3"><dt className="shrink-0 text-white/40">服务时间</dt><dd>{site.hours}</dd></div>
                  <div className="flex gap-3"><dt className="shrink-0 text-white/40">非服务时间</dt><dd>可先通过表单整理需求，工作时间再联系</dd></div>
                  <div className="flex gap-3"><dt className="shrink-0 text-white/40">询价准备</dt><dd>用途、口径、压力/环刚度、连接方式、数量、收货地</dd></div>
                </dl>
              </div>
            </div>

            <div className="rounded-xs border border-line bg-white p-6">
              <p className="eyebrow">VISIT</p>
              <h3 className="mt-2 text-[17px] font-semibold text-ink">到厂与来访</h3>
              <p className="mt-2 flex items-start gap-2 text-[13px] leading-[1.9] text-ink-2">
                <span aria-hidden className="mt-[9px] h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                <span>{site.address}</span>
              </p>
              <p className="mt-3 text-[12.5px] leading-[1.9] text-ink-2">
                来访前请提前一个工作日致电 {site.phoneDisplay} 预约，确认接待时间与路线。
                如需现场洽谈技术规格，可提前告知产品系列和项目需求，便于准备对应资料。
              </p>
              <div className="mt-5 grid gap-2 rounded-xs border border-line bg-soft p-4 text-[12px] leading-[1.8] text-ink-2 sm:grid-cols-3">
                <div><span className="block text-ink-3">STEP 01</span>电话预约</div>
                <div><span className="block text-ink-3">STEP 02</span>确认时间</div>
                <div><span className="block text-ink-3">STEP 03</span>到厂交流</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-t border-line bg-white py-8">
        <div className="container-x flex flex-col gap-3 text-[12.5px] leading-[1.8] text-ink-3 md:flex-row md:items-center md:justify-between">
          <p>本页面公布的联系方式以电话与在线需求表单为主，未公开展示未经确认的即时通讯账号或电子邮箱。</p>
          <p>报价、交期、检验文件与售后服务以双方最终确认的合同或技术协议为准。</p>
        </div>
      </section>
    </>
  );
}
