import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { site } from "@/content/site";
import { siteEn, seriesEn, projectsEn, productEn } from "@/content/site-en";
import { getProduct } from "@/content/products";
import { getProductPhotos } from "@/content/productMedia";

export const metadata: Metadata = {
  title: { absolute: "Huijie Pipe Industry | Plastic Pipe Selection & Specification Reference" },
  description:
    "Jiangxi Huijie Pipe Industry Technology Co., Ltd. product selection reference for PE water pipes, HDPE structured-wall drainage pipes, plastic inspection chambers, MPP cable conduits and PE gas pipes, DN20–DN3000.",
  alternates: { canonical: "/en/" },
};

const stats = [
  { v: "5", l: "product series", s: "water / drainage / chamber / power & telecom / gas" },
  { v: "18", l: "listed products", s: "structured specification reference" },
  { v: "DN20–3000", l: "listed diameter range", s: "pipes, fittings, chambers and accessories" },
  { v: "16", l: "standards referenced", s: "GB/T, CJ/T, DL/T and YD/T series" },
];

const buyerGuides = [
  ["Start with the duty", "Confirm the medium, temperature, working pressure, burial depth, surface load and installation method before choosing a series."],
  ["Check pressure & stiffness together", "PN, SDR, wall thickness and SN are starting points. The final grade should follow the design, applicable product standard and technical agreement."],
  ["Plan joints and installation", "Connection method, fittings, backfill and site handling matter as much as the pipe itself. Follow the standard, project specification and installation guidance."],
  ["Verify documents before order", "Ask for the applicable standards, inspection items and current qualification or test documents. This website does not list unverified certificates or honours."],
];

export default function EnHome() {
  const featured = ["pe-water-pipe", "hdpe-double-wall-corrugated", "mpp-power-pipe", "pe-gas-pipe"]
    .map((slug) => getProduct(slug))
    .filter((p): p is NonNullable<typeof p> => Boolean(p));

  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-50" />
        <div aria-hidden className="absolute -left-36 -top-24 h-[420px] w-[420px] rounded-full bg-[#1E6FA8]/25 blur-[120px]" />
        <div className="container-x relative grid items-center gap-12 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/50">
              <span className="h-[2px] w-8 bg-accent" />
              JIANGXI HUIJIE · ENGINEERING PLASTIC PIPES
            </p>
            <h1 className="mt-6 text-[38px] font-bold leading-[1.1] tracking-tight text-white md:text-[58px]">
              Specify with clarity.
              <span className="mt-2 block bg-gradient-to-r from-[#c7e1f6] via-white to-[#8FC0E8] bg-clip-text text-transparent">
                Start from the duty.
              </span>
            </h1>
            <p className="mt-6 max-w-xl text-[15px] leading-[1.9] text-white/70">
              Jiangxi Huijie Pipe Industry Technology Co., Ltd. presents five product series with structured diameter,
              pressure or ring-stiffness, jointing and wall-structure reference data — so selection starts from the
              conditions your project actually faces.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link href="/en/products/" className="btn-accent px-6">
                Explore products <span aria-hidden>→</span>
              </Link>
              <Link href="/en/contact/" className="btn border border-white/25 text-white hover:border-white/60 hover:bg-white/5">
                Contact sales
              </Link>
            </div>
            <p className="mt-6 text-[12.5px] leading-[1.8] text-white/45">
              Listed specifications are for selection reference only. Final supply and acceptance follow the applicable
              product standard, design basis and signed technical agreement.
            </p>
          </div>

          <div className="relative">
            <div className="glow-brand rounded-xs border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm md:p-8">
              <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-5">
                <div>
                  <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Company fact sheet</p>
                  <p className="mt-2 text-[19px] font-semibold leading-snug text-white">{siteEn.legalName}</p>
                </div>
                <span className="num shrink-0 rounded-full border border-[#8FC0E8]/30 bg-[#8FC0E8]/10 px-3 py-1 text-[11px] text-[#b9dcf5]">EST. 2023</span>
              </div>
              <dl className="mt-5 grid grid-cols-2 gap-x-5 gap-y-5 text-[12px]">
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
                  <dd className="num mt-1 break-all text-white">91360425MAC95K05X0</dd>
                </div>
                <div>
                  <dt className="text-white/40">Location</dt>
                  <dd className="mt-1 text-white">Yongxiu, Jiujiang, Jiangxi</dd>
                </div>
              </dl>
              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {seriesEn.map((s) => (
                  <span key={s.slug} className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-[11px] text-white/65">
                    {s.en}
                  </span>
                ))}
              </div>
              <p className="mt-5 text-[11px] leading-[1.8] text-white/40">
                Company profile is based on the business licence information shown in our corporate materials. For
                project-specific technical documents, please contact sales.
              </p>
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
              <p className="mt-1 text-[11.5px] leading-[1.7] text-ink-3">{s.s}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="mb-8 max-w-2xl">
            <p className="eyebrow">Product series</p>
            <h2 className="h2 mt-2 text-ink">Five series, one structured reference</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
              Browse by series, then compare diameter range, material, jointing method and pressure or ring-stiffness grade.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            {seriesEn.map((s) => (
              <Link key={s.slug} href="/en/products/" className="card card-hover flex flex-col p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-[16px] font-semibold text-ink">{s.en}</h3>
                  <span className="num shrink-0 text-[11.5px] text-ink-3">{s.range}</span>
                </div>
                <p className="mt-3 text-[12.5px] leading-[1.8] text-ink-2">{s.desc}</p>
                <p className="mt-auto pt-4 text-[12px] text-ink-3">{s.count} listed products</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section border-y border-line bg-soft">
        <div className="container-x">
          <div className="mb-8 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Featured products</p>
              <h2 className="h2 mt-2 text-ink">Start with the frequently specified series</h2>
              <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
                Corporate brochure images are shown where available. Products without a confirmed external image use a
                schematic illustration. Parameters remain a reference until confirmed for your order.
              </p>
            </div>
            <Link href="/en/products/" className="text-[14px] text-brand hover:underline">
              All products <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featured.map((p) => {
              const photo = getProductPhotos(p.slug)[0];
              return (
                <Link key={p.slug} href="/en/products/" className="card card-hover group flex flex-col overflow-hidden">
                  <div className={`relative aspect-[16/10] overflow-hidden ${photo ? "bg-[#e9eef3]" : "bg-gradient-to-br from-[#eef4fa] to-[#dfeaf4]"}`}>
                    {photo ? (
                      <>
                        <Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-[1.035]" />
                        <span className="absolute bottom-2.5 right-2.5 rounded-full bg-[#062338]/72 px-2.5 py-1 text-[10px] text-white/90">Corporate brochure image</span>
                      </>
                    ) : (
                      <div className="flex h-full items-center justify-center text-[12px] text-ink-3">Schematic illustration</div>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col p-5">
                    <h3 className="text-[15px] font-semibold leading-snug text-ink">{productEn[p.slug]?.name ?? p.name}</h3>
                    <p className="mt-2 line-clamp-3 text-[12.5px] leading-[1.8] text-ink-2">{productEn[p.slug]?.summary}</p>
                    <span className="mt-auto pt-4 text-[12px] font-medium text-brand">Specifications on request →</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div>
            <p className="eyebrow">Selection & documents</p>
            <h2 className="h2 mt-2 text-ink">What to verify before you order</h2>
            <p className="mt-3 max-w-xl text-[14px] leading-[1.9] text-ink-2">
              Pipe selection is an engineering decision. These are the points we recommend checking with your designer,
              contractor and supplier before confirming a purchase.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {buyerGuides.map(([t, d], i) => (
                <li key={t} className="card p-5">
                  <span className="num text-[12px] font-semibold text-brand">0{i + 1}</span>
                  <p className="mt-2 text-[14px] font-semibold text-ink">{t}</p>
                  <p className="mt-2 text-[12.5px] leading-[1.85] text-ink-2">{d}</p>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow">Project references</p>
            <h2 className="h2 mt-2 text-ink">Typical applications</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
              Project names, pipe specifications and quantities are compiled from project supply records. Contract
              numbers and commercial terms are not disclosed. Scope is subject to the signed contract.
            </p>
            <div className="mt-6 grid gap-4">
              {projectsEn.slice(0, 3).map((p) => (
                <div key={p.slug} className="card p-5">
                  <div className="flex items-center justify-between gap-3">
                    <p className="num text-[11.5px] text-ink-3">{p.year}</p>
                    <p className="text-[11.5px] text-ink-3">{p.place}</p>
                  </div>
                  <h3 className="mt-2 text-[15px] font-semibold leading-snug text-ink">{p.title}</h3>
                  <p className="mt-2 text-[12.5px] leading-[1.8] text-ink-2">{p.scope}</p>
                </div>
              ))}
            </div>
            <Link href="/en/cases/" className="mt-5 inline-flex text-[13px] font-medium text-brand hover:underline">
              View project references <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden bg-accent">
        <div className="container-x flex flex-col gap-5 py-10 md:flex-row md:items-center md:justify-between md:py-12">
          <div>
            <h2 className="text-[26px] font-bold leading-tight text-white md:text-[32px]">Have a duty or specification to check?</h2>
            <p className="mt-2 max-w-2xl text-[13.5px] leading-[1.85] text-white/80">
              Tell us the application, diameter, pressure or ring-stiffness requirement, jointing method and quantity.
              For supply conditions and documents, call our sales hotline.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <a href={`tel:${site.phone}`} className="text-[13px] text-white/85">
              Sales hotline <b className="num ml-1 text-[20px] text-white">{site.phoneDisplay}</b>
            </a>
            <Link href="/en/contact/" className="btn bg-white text-accent hover:bg-white/90">
              Contact sales <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
