import type { Metadata } from "next";
import { site } from "@/content/site";
import { siteEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "Contact | Huijie Pipe Industry" },
  description: "Contact Jiangxi Huijie Pipe Industry: sales hotline 181-7892-5551, address in Yongxiu County, Jiujiang, Jiangxi.",
  alternates: { canonical: "/en/contact/" },
};

export default function EnContact() {
  return (
    <>
      <section className="bg-brand-dark">
        <div className="container-x py-14 md:py-20">
          <p className="eyebrow eyebrow-light">CONTACT</p>
          <h1 className="h1 mt-3 text-white">Talk to a sales engineer</h1>
          <p className="mt-4 max-w-2xl text-[14.5px] leading-[1.9] text-white/70">
            Quotation, samples, technical support or a factory visit — give us the diameter, pressure class and quantity
            and the answer comes back faster.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-4 md:grid-cols-3">
          {[
            ["Sales hotline", site.phoneDisplay, "Mon–Sat 08:00–18:00 (GMT+8)"],
            ["Email", "sales@huijiejx.com", "Attach specification and quantity"],
            ["Factory", "Yongxiu County, Jiujiang, Jiangxi", "Visits by appointment"],
          ].map(([k, v, s]) => (
            <div key={k} className="card p-6">
              <p className="text-[12px] text-ink-3">{k}</p>
              <p className="mt-2 text-[16px] font-semibold leading-snug text-ink">{v}</p>
              <p className="mt-1 text-[12px] text-ink-2">{s}</p>
            </div>
          ))}
        </div>

        <div className="container-x mt-10 max-w-3xl">
          <h2 className="text-[20px] font-bold text-ink">What to include</h2>
          <ul className="mt-3 space-y-2 text-[13.5px] leading-[1.9] text-ink-2">
            <li>· Series and diameter (or the working conditions, if not decided yet)</li>
            <li>· Pressure class PN or ring-stiffness grade SN</li>
            <li>· Total length and delivery location</li>
            <li>· Standard to be applied, if the project specifies one</li>
          </ul>
          <p className="mt-6 text-[12.5px] text-ink-3">
            Company: {site.name} · Registration no. {siteEn.registration}
          </p>
        </div>
      </section>
    </>
  );
}
