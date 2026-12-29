import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { products } from "@/content/products";
import { getProductPhotos } from "@/content/productMedia";
import { seriesEn, productEn } from "@/content/site-en";
import { materialColor } from "@/content/site";
import ProductSchematic from "@/components/ProductSchematic";

export const metadata: Metadata = {
  title: { absolute: "Products | Huijie Pipe Industry" },
  description: "PE water pipes, HDPE structured-wall sewer pipes, plastic inspection chambers, MPP cable conduits and PE gas pipes, DN20–DN3000.",
  alternates: { canonical: "/en/products/" },
};

const materialEn: Record<string, string> = {
  "钢丝 + PE100": "Steel wire + PE100",
  "钢带 + PE": "Steel strip + PE",
  "SMC 复合材料": "SMC composite",
};

const connectionEn: Record<string, string> = {
  热熔对接: "Butt fusion",
  电熔连接: "Electrofusion",
  法兰连接: "Flanged",
  热熔承插: "Socket fusion",
  电熔焊接: "Electrofusion welding",
  承插胶圈: "Gasket socket",
  热熔带: "Hot-melt tape",
  承插电熔: "Socket electrofusion",
  电熔: "Electrofusion",
  "承插 + 胶圈": "Push-fit + gasket",
  现场开孔: "Field opening",
  井座承插: "Chamber-base socket",
  "螺栓固定（重载）": "Bolted (heavy-duty)",
  承插: "Push-fit",
  螺栓固定: "Bolted",
  "承插 + 管枕": "Push-fit + pipe cradle",
  承插胶粘: "Solvent-cemented socket",
  "承插 + 直接头": "Push-fit + coupler",
  直接头: "Coupler",
};

const rangeEn: Record<string, string> = {
  "井筒 DN200–630": "Shaft DN200–630",
  "圆形 Φ450–Φ700 / 方形 450×300–800×1200": "Round Φ450–Φ700 / Square 450×300–800×1200",
  "一路 – 八路": "1–8 meter positions",
  "Φ110（7 孔）": "Φ110 (7 holes)",
};

export default function EnProducts() {
  return (
    <>
      <section className="bg-brand-dark">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow eyebrow-light">PRODUCTS</p>
          <h1 className="h1 mt-3 text-white">Five series, 18 standard products</h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.9] text-white/70">
            Diameter coverage DN20–DN3000. Specification matrices (diameter, wall thickness, SDR, pressure or ring
            stiffness, theoretical weight) are available on request in CSV or Excel for design institutes.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {seriesEn.map((s) => (
              <a key={s.slug} href={`#${s.slug}`} className="rounded-xs border border-white/20 px-3 py-1.5 text-[12.5px] text-white/80 hover:border-white/50 hover:text-white">
                {s.en}
              </a>
            ))}
          </div>
        </div>
      </section>

      {seriesEn.map((s) => {
        const list = products.filter((p) => p.category === s.slug);
        return (
          <section key={s.slug} id={s.slug} className="section border-b border-line">
            <div className="container-x">
              <div className="flex flex-col gap-2 border-b border-line pb-4 md:flex-row md:items-baseline md:justify-between">
                <h2 className="text-[24px] font-bold text-ink md:text-[28px]">{s.en}</h2>
                <p className="num text-[12.5px] text-ink-3">
                  {list.length} products · {s.range}
                </p>
              </div>
              <p className="mt-3 max-w-2xl text-[13.5px] leading-[1.9] text-ink-2">{s.desc}</p>
              <div className="mt-6 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {list.map((p) => {
                  const photo = getProductPhotos(p.slug)[0];
                  const color = materialColor[p.material] ?? "#12507F";
                  return (
                    <article
                      key={p.slug}
                      tabIndex={0}
                      className="card group relative flex flex-col overflow-hidden outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand"
                    >
                      <span aria-hidden className="absolute inset-x-0 top-0 z-10 h-[3px]" style={{ background: color }} />
                      <div className="relative aspect-[16/10] overflow-hidden border-b border-line bg-soft">
                        <div
                          className="absolute inset-0"
                          style={{ background: `radial-gradient(circle at 50% 42%, ${color}1f, transparent 64%)` }}
                        >
                          <div className="pointer-events-none absolute inset-x-2 bottom-[56px] top-3 flex items-center justify-center">
                            <ProductSchematic
                              slug={p.slug}
                              compact
                              className="h-full w-full drop-shadow-[0_5px_8px_rgba(11,53,87,0.08)]"
                            />
                          </div>
                          <div className="absolute inset-x-0 bottom-2 flex flex-col items-center gap-1.5">
                            <span className="rounded-full border border-brand/15 bg-white/90 px-3 py-1 text-[11px] font-medium text-brand shadow-sm">
                              Schematic illustration
                            </span>
                            <span className="text-[11px] text-ink-3">
                              {photo ? "Hover or tap to view photo" : "Refer to specifications"}
                            </span>
                          </div>
                        </div>
                        {photo && (
                          <div
                            aria-hidden
                            className="absolute inset-0 z-[1] overflow-hidden bg-brand-dark opacity-0 translate-x-full transition-[transform,opacity] duration-700 ease-out will-change-transform group-hover:translate-x-0 group-hover:opacity-100 group-focus:translate-x-0 group-focus:opacity-100 motion-reduce:transition-none"
                          >
                            <Image
                              src={photo.src}
                              alt=""
                              fill
                              sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                              className="object-cover"
                            />
                            <span className="absolute bottom-3 right-3 z-[2] rounded-full bg-ink/70 px-2.5 py-1 text-[10px] font-medium tracking-wide text-white backdrop-blur">
                              Corporate brochure image
                            </span>
                          </div>
                        )}
                        <span className="absolute left-3 top-3 z-[3] rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-medium text-brand shadow-sm backdrop-blur">
                          {s.en}
                        </span>
                      </div>
                      <div className="flex flex-1 flex-col p-5">
                        <span className="tag self-start !bg-brand-tint !text-brand">
                          {materialEn[p.material] ?? p.material}
                        </span>
                        <h3 className="mt-2.5 text-[15px] font-semibold text-ink">
                          {productEn[p.slug]?.name ?? p.name}
                        </h3>
                        <p className="mt-2 line-clamp-2 text-[12.5px] leading-[1.8] text-ink-2">
                          {productEn[p.slug]?.summary}
                        </p>
                        <dl className="mt-4 space-y-1.5 border-t border-line pt-3 text-[12px]">
                          <div className="flex items-baseline justify-between gap-3">
                            <dt className="shrink-0 text-ink-3">Range</dt>
                            <dd
                              className="num line-clamp-1 text-right text-ink"
                              title={p.dnLabel ? (rangeEn[p.dnLabel] ?? p.dnLabel) : undefined}
                            >
                              {p.dnLabel
                                ? (rangeEn[p.dnLabel] ?? p.dnLabel)
                                : `DN${p.dnRange[0]}–${p.dnRange[1]}`}
                            </dd>
                          </div>
                          <div className="flex items-baseline justify-between gap-3">
                            <dt className="shrink-0 text-ink-3">
                              {p.stiffness ? "Stiffness" : p.pressure ? "Pressure" : "Joining"}
                            </dt>
                            <dd className="text-right text-ink">
                              {(p.stiffness ?? p.pressure)?.join(" / ") ??
                                p.connection.map((c) => connectionEn[c] ?? c).join(" / ")}
                            </dd>
                          </div>
                        </dl>
                        <p className="mt-auto pt-4 text-[12px] text-brand">Specifications on request</p>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}

      <section className="section bg-soft">
        <div className="container-x max-w-3xl">
          <p className="eyebrow">Documentation</p>
          <h2 className="h2 mt-2 text-ink">Need the full specification matrix?</h2>
          <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
            We publish diameter, wall thickness, SDR, pressure or ring-stiffness grade and theoretical weight for every
            standard size. Ask us for the CSV for the series you need — or tell us the working conditions and we will
            propose the class.
          </p>
          <Link href="/en/contact/" className="btn-accent mt-6">
            Request specifications <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </>
  );
}
