import type { Metadata } from "next";
import Link from "next/link";
import { products } from "@/content/products";
import { seriesEn, productEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "Products | Huijie Pipe Industry" },
  description: "PE water pipes, HDPE structured-wall sewer pipes, plastic inspection chambers, MPP cable conduits and PE gas pipes, DN20–DN3000.",
  alternates: { canonical: "/en/products/" },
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
                {list.map((p) => (
                  <div key={p.slug} className="card flex flex-col p-5">
                    <h3 className="text-[15px] font-semibold text-ink">{productEn[p.slug]?.name ?? p.name}</h3>
                    <p className="mt-2 text-[12.5px] leading-[1.8] text-ink-2">{productEn[p.slug]?.summary}</p>
                    <dl className="mt-3 space-y-1.5 border-t border-line pt-3 text-[12px]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-3">Range</dt>
                        <dd className="num text-right text-ink">{p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-ink-3">{p.stiffness ? "Stiffness" : p.pressure ? "Pressure" : "Joining"}</dt>
                        <dd className="text-right text-ink">
                          {(p.stiffness ?? p.pressure)?.join(" / ") ?? p.connection.join(" / ")}
                        </dd>
                      </div>
                    </dl>
                    <p className="mt-auto pt-4 text-[12px] text-brand">
                      Specifications on request
                    </p>
                  </div>
                ))}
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
