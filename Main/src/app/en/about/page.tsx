import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { siteEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "About | Huijie Pipe Industry" },
  description: "About Jiangxi Huijie Pipe Industry Technology Co., Ltd. — company facts, product scope and how this specification reference is prepared.",
  alternates: { canonical: "/en/about/" },
};

const principles = [
  ["Ask about the duty first", "Medium, temperature, design pressure, burial conditions and jointing requirements come before a model number."],
  ["Compare the right parameters", "Diameter, wall thickness, PN / SDR or SN, material and connection method should be checked together."],
  ["Keep documents traceable", "Applicable standards, inspection items and technical requirements should be confirmed in the quotation and agreement."],
  ["Leave the margin clear", "Listed parameters are a starting point for selection, not a replacement for design documents or the signed supply agreement."],
];

export default function EnAbout() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-45" />
        <div className="container-x relative py-16 md:py-24">
          <div className="grid items-end gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div>
              <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/50">
                <span className="h-[2px] w-8 bg-accent" />
                ABOUT HUIJIE · JIANGXI
              </p>
              <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight text-white md:text-[58px]">
                Clear information for
                <span className="mt-2 block text-[#9ecbf0]">better pipe decisions.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.95] text-white/70">
                Jiangxi Huijie Pipe Industry Technology Co., Ltd. was established in March 2023 in Yongxiu County,
                Jiujiang, Jiangxi. This website brings the five product series into one structured reference covering
                material, diameter, pressure or ring stiffness, connection method and specification tables.
              </p>
            </div>
            <div className="rounded-xs border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Company at a glance</p>
              <p className="num mt-3 text-[44px] font-bold leading-none text-white">2023</p>
              <p className="mt-2 text-[13px] text-white/60">Established in Yongxiu, Jiangxi</p>
              <div className="mt-5 grid grid-cols-3 gap-3 border-t border-white/10 pt-5">
                <div><p className="num text-[23px] font-semibold text-white">5</p><p className="mt-1 text-[11px] text-white/50">Product series</p></div>
                <div><p className="num text-[23px] font-semibold text-white">18</p><p className="mt-1 text-[11px] text-white/50">Listed products</p></div>
                <div><p className="num text-[23px] font-semibold text-white">3000</p><p className="mt-1 text-[11px] text-white/50">Max listed DN</p></div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div>
            <p className="eyebrow">Company profile</p>
            <h2 className="h2 mt-2 text-ink">A clear expression from a Jiangxi pipe company</h2>
            <div className="mt-5 max-w-3xl space-y-4 text-[14px] leading-[1.95] text-ink-2">
              <p>
                Our listed range covers five series: PE water supply pipes and fittings, HDPE and PP-HM structured-wall
                drainage pipes, plastic inspection chambers and accessories, MPP and CPVC cable conduits, and PE gas pipes.
                The listed diameter range extends from DN20 to DN3000 across suitable product types.
              </p>
              <p>
                Municipal water supply, building drainage, buried power and telecom duct banks, gas distribution and
                irrigation projects each face different pressures, external loads, connection requirements and acceptance
                checks. The product centre sets out these differences through a common specification structure, so a
                purchaser can compare options before asking for a quotation.
              </p>
              <p>
                Product information is provided for selection reference. Dimensions, pressure grades, ring stiffness,
                standards, test documents and delivery terms should be confirmed against the applicable product standard,
                design basis and signed contract. This website does not present unverified certificates, honours or
                factory photographs as company qualifications.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {principles.map(([t, d], i) => (
                <div key={t} className="card p-5">
                  <span className="num text-[12px] font-semibold text-brand">0{i + 1}</span>
                  <h3 className="mt-2 text-[15px] font-semibold text-ink">{t}</h3>
                  <p className="mt-2 text-[13px] leading-[1.85] text-ink-2">{d}</p>
                </div>
              ))}
            </div>
          </div>

          <aside className="h-fit rounded-xs border border-line bg-soft p-6">
            <p className="eyebrow">Company facts</p>
            <h2 className="mt-2 text-[18px] font-semibold text-ink">Based on licence details</h2>
            <dl className="mt-4 space-y-3 text-[12.5px]">
              {[
                ["Legal name", siteEn.legalName],
                ["Founded", "03 March 2023"],
                ["Registered capital", siteEn.capital],
                ["Registration no.", siteEn.registration],
                ["Location", "Yongxiu County, Jiujiang, Jiangxi, China"],
                ["Sales hotline", site.phoneDisplay],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line pt-3 first:border-t-0 first:pt-0">
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="mt-1 break-words font-medium leading-[1.7] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-4 border-t border-line pt-4 text-[11.5px] leading-[1.85] text-ink-3">
              Registration details are transcribed from the Jiangxi Huijie business licence in our corporate materials.
              Where a detail differs from a later official register, the latest registered information prevails.
            </p>
          </aside>
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Next step</p>
            <h2 className="mt-2 text-[26px] font-bold leading-tight text-ink md:text-[32px]">See how the products are organized.</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">Browse the photo-forward product reference or call our sales hotline to discuss a requirement.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/en/products/" className="btn-primary">View products <span aria-hidden>→</span></Link>
            <Link href="/en/contact/" className="btn-outline">Contact sales</Link>
          </div>
        </div>
      </section>
    </>
  );
}
