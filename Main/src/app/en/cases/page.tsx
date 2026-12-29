import type { Metadata } from "next";
import Link from "next/link";
import { projectsEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "Projects | Huijie Pipe Industry" },
  description: "Project reference records for Jiangxi Huijie Pipe Industry: village water supply, county water and sewerage, and pipeline supply scopes.",
  alternates: { canonical: "/en/cases/" },
};

export default function EnCases() {
  return (
    <>
      <section className="relative overflow-hidden bg-brand-dark">
        <div className="absolute inset-0 hero-mask" />
        <div className="absolute inset-0 hero-grid opacity-45" />
        <div className="container-x relative py-16 md:py-24">
          <p className="flex items-center gap-3 text-[11px] uppercase tracking-[0.22em] text-white/50">
            <span className="h-[2px] w-8 bg-accent" />
            PROJECT REFERENCES
          </p>
          <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight text-white md:text-[56px]">Project references</h1>
          <p className="mt-6 max-w-3xl text-[15px] leading-[1.95] text-white/70">
            Project names, pipe specifications and quantities are compiled from project supply records to illustrate
            typical application scenarios. Contract numbers, unit prices and commercial terms are not published.
            Specific supply scope and requirements are subject to the signed contract.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x">
          <div className="grid gap-5 md:grid-cols-2">
            {projectsEn.map((p, index) => (
              <article key={p.slug} className="card card-hover flex flex-col p-6 md:p-7">
                <div className="flex items-center justify-between gap-3">
                  <span className="num text-[12px] tracking-[0.08em] text-brand">{String(index + 1).padStart(2, "0")} / {p.year}</span>
                  <span className="rounded-full bg-brand-tint px-3 py-1 text-[11px] font-medium text-brand">{p.place}</span>
                </div>
                <h2 className="mt-4 text-[19px] font-semibold leading-snug text-ink">{p.title}</h2>
                <p className="mt-3 border-t border-line pt-3 text-[13px] leading-[1.9] text-ink-2">{p.scope}</p>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col gap-3 rounded-xs border border-line bg-soft p-5 text-[12.5px] leading-[1.9] text-ink-2 md:flex-row md:items-center md:justify-between">
            <p>Project records are for similar-project reference only. Product availability, standards and documents should be confirmed for each new inquiry.</p>
            <Link href="/en/products/" className="shrink-0 font-medium text-brand hover:underline">Browse products →</Link>
          </div>
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">Your project next?</p>
            <h2 className="mt-2 text-[26px] font-bold leading-tight text-ink md:text-[32px]">Discuss the duty and specification.</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
              Tell us the application, series, diameter, pressure or ring-stiffness requirement and quantity. We can then
              check which listed product and documents are relevant to your inquiry.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link href="/en/contact/" className="btn-primary">Contact sales <span aria-hidden>→</span></Link>
            <Link href="/en/products/" className="btn-outline">Product centre</Link>
          </div>
        </div>
      </section>
    </>
  );
}
