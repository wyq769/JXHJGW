import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/content/site";
import { siteEn } from "@/content/site-en";

export const metadata: Metadata = {
  title: { absolute: "Contact | Huijie Pipe Industry" },
  description: "Contact Jiangxi Huijie Pipe Industry: sales hotline 181-7892-5551, service hours and company address in Yongxiu County, Jiujiang, Jiangxi.",
  alternates: { canonical: "/en/contact/" },
};

const checklist = [
  "Application, medium and working temperature",
  "Series and diameter, or the site conditions if the series is not decided",
  "Pressure class PN or ring-stiffness grade SN, where applicable",
  "Connection method, quantity and delivery location",
  "Standard version, inspection requirements and any special technical conditions",
];

const addressEn = "North Side of Junshan Rongqi Avenue, Yunshan Economic Development Zone, Yongxiu County, Jiujiang, Jiangxi, China";

export default function EnContact() {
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
                CONTACT HUIJIE
              </p>
              <h1 className="mt-5 text-[38px] font-bold leading-[1.12] tracking-tight text-white md:text-[56px]">
                Describe the duty.
                <span className="mt-2 block text-[#9ecbf0]">Make the quotation relevant.</span>
              </h1>
              <p className="mt-6 max-w-2xl text-[15px] leading-[1.95] text-white/70">
                Call our sales hotline to discuss product selection, specification checks or a project inquiry. Having
                the application, material requirement, diameter, pressure or ring-stiffness class, connection method,
                quantity and delivery location ready helps us respond with the right questions.
              </p>
            </div>
            <div className="rounded-xs border border-white/10 bg-white/[0.055] p-6 backdrop-blur-sm md:p-7">
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/40">Sales hotline</p>
              <a href={`tel:${site.phone}`} className="num mt-3 block text-[32px] font-bold leading-none text-white transition hover:text-[#9ecbf0] md:text-[38px]">
                {site.phoneDisplay}
              </a>
              <p className="mt-4 border-t border-white/10 pt-4 text-[12.5px] leading-[1.85] text-white/55">
                Mon–Sat 08:00–18:00 (GMT+8) · Contact: Mr. Jiang
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line bg-white">
        <div className="container-x grid gap-px bg-line md:grid-cols-3">
          <div className="bg-white px-1 py-7 md:px-7">
            <p className="text-[12px] text-ink-3">Sales hotline</p>
            <p className="num mt-2 text-[22px] font-semibold leading-none text-ink">{site.phoneDisplay}</p>
            <a href={`tel:${site.phone}`} className="mt-3 inline-block text-[12.5px] font-medium text-brand hover:underline">Call now →</a>
          </div>
          <div className="bg-white px-1 py-7 md:px-7">
            <p className="text-[12px] text-ink-3">Service hours</p>
            <p className="mt-2 text-[17px] font-semibold leading-snug text-ink">Mon–Sat 08:00–18:00</p>
            <p className="mt-2 text-[12px] leading-[1.8] text-ink-2">GMT+8 · Outside these hours, please call again during service time.</p>
          </div>
          <div className="bg-white px-1 py-7 md:px-7">
            <p className="text-[12px] text-ink-3">Company address</p>
            <p className="mt-2 text-[17px] font-semibold leading-snug text-ink">Yongxiu County, Jiujiang, Jiangxi</p>
            <p className="mt-2 text-[12px] leading-[1.8] text-ink-2">{addressEn}</p>
            <a href={`https://uri.amap.com/search?keyword=${encodeURIComponent(addressEn)}`} target="_blank" rel="noopener noreferrer" className="mt-2 inline-block text-[12.5px] font-medium text-brand hover:underline">Open location in Amap →</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 lg:grid-cols-[1fr_360px]">
          <div className="max-w-3xl">
            <p className="eyebrow">What to include</p>
            <h2 className="h2 mt-2 text-ink">Prepare these details before calling</h2>
            <p className="mt-3 text-[14px] leading-[1.9] text-ink-2">
              You do not need a final model number. The more clearly the conditions are stated, the easier it is to check
              which series and specification should be discussed next.
            </p>
            <ul className="mt-6 space-y-3">
              {checklist.map((item, index) => (
                <li key={item} className="flex gap-4 rounded-xs border border-line bg-white p-4 text-[13.5px] leading-[1.85] text-ink-2">
                  <span className="num shrink-0 text-[12px] font-semibold text-brand">0{index + 1}</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 rounded-xs border border-line bg-soft p-5 text-[12.5px] leading-[1.9] text-ink-2">
              <p className="font-medium text-ink">About online inquiries</p>
              <p className="mt-1">
                The website inquiry form is currently available in Chinese. Where online receiving is not configured, it
                prepares a copyable request for you to send or read to us by phone; it does not claim to have submitted a
                message automatically.
              </p>
              <Link href="/contact/" className="mt-2 inline-block font-medium text-brand hover:underline">Open inquiry form (Chinese) →</Link>
            </div>
          </div>

          <aside className="h-fit rounded-xs border border-line bg-soft p-6 text-[12.5px]">
            <p className="eyebrow">Visit & contact</p>
            <h2 className="mt-2 text-[18px] font-semibold text-ink">Before visiting</h2>
            <p className="mt-3 leading-[1.9] text-ink-2">
              Please call at least one working day ahead to confirm the reception time and route. If you would like to
              review technical specifications on site, tell us the product series and project requirements in advance.
            </p>
            <dl className="mt-5 space-y-3 border-t border-line pt-4">
              <div><dt className="text-ink-3">Company</dt><dd className="mt-0.5 leading-[1.75] font-medium text-ink">{siteEn.legalName}</dd></div>
              <div><dt className="text-ink-3">Registration no.</dt><dd className="num mt-0.5 leading-[1.75] font-medium text-ink">{siteEn.registration}</dd></div>
              <div><dt className="text-ink-3">Sales hotline</dt><dd className="num mt-0.5 font-medium text-ink">{site.phoneDisplay}</dd></div>
            </dl>
          </aside>
        </div>
      </section>
    </>
  );
}
