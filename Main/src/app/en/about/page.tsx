import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "About | Huijie Pipe Industry" },
  description: "Jiangxi Huijie Pipe Industry Technology Co., Ltd. — plastic pipe manufacturer in Yongxiu, Jiujiang, Jiangxi, founded 2023.",
  alternates: { canonical: "/en/about/" },
};

export default function EnAbout() {
  return (
    <>
      <section className="bg-brand-dark">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow eyebrow-light">ABOUT</p>
          <h1 className="h1 mt-3 text-white">A pipe maker that publishes its numbers</h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.9] text-white/70">
            Founded in 2023 in Yongxiu County, Jiujiang, Jiangxi. We manufacture plastic pipes and fittings for
            municipal water, building plumbing, power & telecom duct banks, gas distribution, irrigation and sponge-city
            projects.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="max-w-2xl space-y-4 text-[14px] leading-[1.9] text-ink-2">
            <p>
              Our product range covers five series: PE water pipes and fittings, HDPE/PP-HM structured-wall drainage
              pipes, plastic inspection chambers and accessories, MPP/CPVC cable conduits, and PE gas pipes. Diameter
              coverage runs from DN20 to DN3000.
            </p>
            <p>
              The plant runs separate extrusion lines for PE, PVC-U and PP-R, plus structured-wall lines, with in-line
              wall-thickness and diameter gauging. Incoming material, in-process dimensions and finished-goods tests are
              recorded per batch, so a delivered coil or length can be traced back to its material lot and joint
              parameters.
            </p>
            <p>
              We work mainly with municipal contractors, EPC contractors and design institutes. When a specification is
              not standard, we produce to drawing; when it is standard, we keep common sizes in stock so a site is not
              waiting on a production run.
            </p>
          </div>
          <aside className="panel-soft h-fit p-5 text-[12.5px]">
            <h2 className="text-[13px] font-semibold text-ink">Company facts</h2>
            <dl className="mt-3 space-y-2.5">
              {[
                ["Legal name", siteEn.legalName],
                ["Founded", siteEn.founded],
                ["Registered capital", siteEn.capital],
                ["Registration no.", siteEn.registration],
                ["Address", "Yunshan EDZ, Yongxiu County, Jiujiang, Jiangxi, China"],
                ["Sales hotline", site.phoneDisplay],
              ].map(([k, v]) => (
                <div key={k}>
                  <dt className="text-ink-3">{k}</dt>
                  <dd className="mt-0.5 leading-[1.7] text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
