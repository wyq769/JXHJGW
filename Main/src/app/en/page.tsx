import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { seriesEn, projectsEn, productEn } from "@/content/site-en";
import { products } from "@/content/products";

export const metadata: Metadata = {
  title: { absolute: "Huijie Pipe Industry | Plastic Pipes for Water, Sewer, Duct and Gas" },
  description:
    "Jiangxi Huijie Pipe Industry Technology Co., Ltd. manufactures PE water pipes, HDPE structured-wall sewer pipes, plastic inspection chambers, MPP cable conduits and PE gas pipes, DN20–DN3000.",
  alternates: { canonical: "/en/" },
};

const stats = [
  { v: "5", l: "product series", s: "water / sewer / chamber / duct / gas" },
  { v: "18", l: "standard products", s: "each with a full spec matrix" },
  { v: "DN20–3000", l: "diameter range", s: "plain, structured, shaft" },
  { v: "16", l: "standards applied", s: "GB/T, CJ/T, DL/T, YD/T" },
];

export default function EnHome() {
  const featured = products.slice(0, 4);
  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div className="container-x relative grid items-center gap-10 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow eyebrow-light">JIANGXI HUIJIE · PLASTIC PIPE MANUFACTURING</p>
            <h1 className="mt-4 text-[34px] font-bold leading-[1.12] text-white md:text-[52px]">
              Pipes engineered to spec,{" "}
              <span className="text-[#8FC0E8]">full range, verifiable</span>
            </h1>
            <p className="mt-5 max-w-xl text-[15px] leading-[1.9] text-white/70">
              Five series covering water supply, drainage & sewer, inspection chambers, power & telecom duct and gas
              distribution. Every item is published with diameter, wall thickness, pressure or ring-stiffness data, so
              selection and quotation start from numbers instead of phone calls.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/en/contact/" className="btn-accent">
                Request a quote <span aria-hidden>→</span>
              </Link>
              <Link href="/en/products/" className="btn border border-white/25 text-white hover:border-white/60 hover:bg-white/5">
                View products
              </Link>
              <span className="text-[13px] text-white/50">
                Sales hotline <b className="num ml-1 text-white">181-7892-5551</b>
              </span>
            </div>
          </div>

          <div className="relative">
            <div className="border border-white/10 bg-white/[0.03] p-6">
              <p className="text-[11px] uppercase tracking-[0.2em] text-white/40">Factory</p>
              <p className="mt-3 text-[15px] leading-[1.9] text-white/80">
                Yongxiu County, Jiujiang, Jiangxi — extrusion lines for PE / PVC-U / PP-R pipes and structured-wall
                lines, with in-line thickness gauging and batch record keeping.
              </p>
              <dl className="mt-5 grid grid-cols-2 gap-4 border-t border-white/10 pt-4 text-[12px]">
                <div>
                  <dt className="text-white/40">Founded</dt>
                  <dd className="num mt-1 text-white">2023</dd>
                </div>
                <div>
                  <dt className="text-white/40">Registered capital</dt>
                  <dd className="num mt-1 text-white">CNY 28 million</dd>
                </div>
                <div>
                  <dt className="text-white/40">Registration no.</dt>
                  <dd className="num mt-1 text-white">91360425MAC95K05X0</dd>
                </div>
                <div>
                  <dt className="text-white/40">Lead time</dt>
                  <dd className="mt-1 text-white">Stock sizes 1–3 days</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-x grid grid-cols-2 gap-px bg-line md:grid-cols-4">
          {stats.map((s) => (
            <div key={s.l} className="bg-white px-5 py-7">
              <p className="num text-[30px] font-bold leading-none text-ink md:text-[34px]">{s.v}</p>
              <p className="mt-2 text-[13px] font-medium text-ink">{s.l}</p>
              <p className="mt-1 text-[11.5px] text-ink-3">{s.s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Products</p>
            <h2 className="h2 mt-2 text-ink">Five series, one spec language</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
              Each series is documented with diameter range, pressure or ring-stiffness grade and jointing method.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {seriesEn.map((s) => (
              <Link key={s.slug} href="/en/products/" className="card card-hover flex flex-col p-5">
                <div className="flex items-baseline justify-between">
                  <h3 className="text-[16px] font-semibold text-ink">{s.en}</h3>
                  <span className="num text-[11.5px] text-ink-3">{s.range}</span>
                </div>
                <p className="mt-3 text-[12.5px] leading-[1.8] text-ink-2">{s.desc}</p>
                <p className="mt-auto pt-4 text-[12px] text-ink-3">{s.count} products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-soft">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Projects</p>
              <h2 className="h2 mt-2 text-ink">Supplied against signed contracts</h2>
              <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
                Project names, pipe specifications and quantities are taken from purchase contracts; contract numbers
                and amounts are not disclosed.
              </p>
            </div>
            <Link href="/en/cases/" className="text-[14px] text-brand hover:underline">
              All projects <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {projectsEn.slice(0, 3).map((p) => (
              <div key={p.slug} className="card p-5">
                <p className="num text-[11.5px] text-ink-3">{p.year}</p>
                <h3 className="mt-2 text-[15px] font-semibold leading-snug text-ink">{p.title}</h3>
                <p className="mt-2 text-[12px] text-ink-3">{p.place}</p>
                <p className="mt-3 border-t border-line pt-3 text-[12.5px] leading-[1.8] text-ink-2">{p.scope}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow">Quality</p>
            <h2 className="h2 mt-2 text-ink">Records from raw material to dispatch</h2>
            <ul className="mt-6 space-y-3">
              {[
                ["Incoming material", "PE100 / PE80 grade verified per batch, with supplier certificate."],
                ["In-process", "In-line wall thickness and outer diameter monitoring on every line."],
                ["Finished goods", "Hydrostatic, ring-stiffness, drop-impact and tensile tests per standard."],
                ["Traceability", "Batch records and joint parameters archived per order."],
              ].map(([t, d]) => (
                <li key={t} className="border-l-2 border-brand/30 pl-3">
                  <p className="text-[13.5px] font-semibold text-ink">{t}</p>
                  <p className="mt-1 text-[12.5px] leading-[1.8] text-ink-2">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Key products</p>
            <div className="mt-6 divide-y divide-line border-y border-line">
              {featured.map((p) => (
                <div key={p.slug} className="py-3">
                  <p className="text-[13.5px] font-medium text-ink">{productEn[p.slug]?.name ?? p.name}</p>
                  <p className="mt-1 text-[12px] leading-[1.7] text-ink-2">{productEn[p.slug]?.summary}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-accent">
        <div className="container-x flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div>
            <h2 className="text-[26px] font-bold leading-tight text-white md:text-[32px]">Need a quotation or selection support?</h2>
            <p className="mt-2 text-[13.5px] text-white/80">
              Tell us diameter, pressure class and quantity — a quotation and lead time within one working hour.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span className="text-[13px] text-white/80">
              Sales hotline <b className="num ml-1 text-[20px] text-white">{site.phoneDisplay}</b>
            </span>
            <Link href="/en/contact/" className="btn bg-white text-accent hover:bg-white/90">
              Write to us <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
