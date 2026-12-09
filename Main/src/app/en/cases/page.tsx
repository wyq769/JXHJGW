import type { Metadata } from "next";
import { projectsEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "Projects | Huijie Pipe Industry" },
  description: "Reference projects supplied by Jiangxi Huijie Pipe Industry: village water supply, county sewer EPC, gas distribution and cable duct programmes.",
  alternates: { canonical: "/en/cases/" },
};

export default function EnCases() {
  return (
    <>
      <section className="bg-brand-dark">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow eyebrow-light">PROJECTS</p>
          <h1 className="h1 mt-3 text-white">Supplied against signed contracts</h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.9] text-white/70">
            Project names, pipe specifications and quantities come from purchase contracts. Contract numbers, unit
            prices and amounts are not published.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-4 md:grid-cols-2">
          {projectsEn.map((p) => (
            <article key={p.slug} className="card flex flex-col p-6">
              <div className="flex items-baseline justify-between">
                <p className="num text-[11.5px] text-ink-3">{p.year}</p>
                <p className="text-[11.5px] text-ink-3">{p.place}</p>
              </div>
              <h2 className="mt-3 text-[17px] font-semibold leading-snug text-ink">{p.title}</h2>
              <p className="mt-3 border-t border-line pt-3 text-[13px] leading-[1.9] text-ink-2">{p.scope}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section border-t border-line bg-soft">
        <div className="container-x max-w-3xl">
          <h2 className="h2 text-ink">Your project next?</h2>
          <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
            Send drawings or a bill of quantities — we will return a material proposal by series, diameter and pressure
            class, plus lead time.
          </p>
        </div>
      </section>
    </>
  );
}
