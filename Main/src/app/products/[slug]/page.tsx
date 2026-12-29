import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumb from "@/components/Breadcrumb";
import PipeSection from "@/components/PipeSection";
import PipeRing from "@/components/PipeRing";
import ProductCard from "@/components/ProductCard";
import ProductGallery from "@/components/ProductGallery";
import SpecExplorer from "@/components/SpecExplorer";
import InquiryForm from "@/components/InquiryForm";
import { getCategory, getProduct, products } from "@/content/products";
import { getProductPhotos } from "@/content/productMedia";
import { solutions } from "@/content/solutions";
import { site } from "@/content/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) return { title: "产品未找到" };
  return {
    title: `${p.name} 规格参数 · ${p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}`,
    description: `${p.name}，执行 ${p.standard}，规格 ${p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}，${(p.stiffness ?? p.pressure ?? []).join(" / ")}。提供规格参数表、连接方式与询价。`,
  };
}

export default async function ProductDetail({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();
  const cat = getCategory(p.category)!;
  const related = products.filter((x) => x.category === p.category && x.slug !== p.slug).slice(0, 4);
  const relatedSolutions = solutions.filter((s) => s.products.includes(p.slug));
  const photos = getProductPhotos(p.slug);

  const dnOptions = Array.from(new Set(p.spec.rows.map((r) => (String(r[0]).startsWith("Φ") ? String(r[0]) : `DN${r[0]}`))));
  const pnList = p.stiffness ?? p.pressure ?? [];
  const levelLabel = p.stiffness ? "环刚度等级" : "压力等级";

  // 剖面示意：产品自带 section 数据时画管材剖面，结构件/配套件用图标占位。
  const sec = p.section;

  return (
    <>
      <Breadcrumb items={[{ label: "产品中心", href: "/products/" }, { label: cat.name, href: `/products/#${cat.slug}` }, { label: p.name }]} />

      {/* 产品头部 */}
      <section className="border-b border-line bg-white">
        <div className="container-x grid gap-10 py-10 md:grid-cols-12 md:py-14">
          <div className={photos.length ? "md:col-span-6" : "md:col-span-7"}>
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag-brand">{p.material}</span>
              <span className="tag">{cat.name}</span>
              <span className="tag">执行标准 {p.standard}</span>
            </div>
            <h1 className="h1 mt-4 text-ink">{p.name}</h1>
            <p className="lead mt-4 max-w-2xl">{p.summary}</p>

            <dl className="mt-7 grid grid-cols-2 gap-x-6 gap-y-4 border-t border-line pt-6 sm:grid-cols-3">
              {[
                { k: "规格范围", v: p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}` },
                // 只有压力管/结构壁管才有等级项，避免结构件出现空的"压力等级"
                ...(pnList.length ? [{ k: levelLabel, v: pnList.join(" / ") }] : []),
                { k: "连接方式", v: p.connection.join(" / ") },
                { k: "供货长度", v: p.length },
                { k: "外观", v: p.colorDesc },
                { k: "材质", v: p.material },
              ].map((it) => (
                <div key={it.k}>
                  <dt className="text-[12px] text-ink-3">{it.k}</dt>
                  <dd className="mt-0.5 text-[14px] text-ink">{it.v}</dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap gap-3">
              <a href="#inquiry" className="btn-accent px-7">
                获取报价
              </a>
              <a href="#spec" className="btn-outline px-7">
                查看规格表
              </a>
            </div>
          </div>

          <div className={photos.length ? "md:col-span-6" : "md:col-span-5"}>
            {photos.length > 0 ? (
              <ProductGallery photos={photos} productName={p.name} priority />
            ) : (
              <div className="rounded-xs border border-line bg-soft p-4">
                <div className="mb-3 flex items-center justify-between gap-3 px-1">
                  <span className="inline-flex items-center gap-2 text-[12px] font-medium text-brand">
                    <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-brand/60" />
                    资料示意
                  </span>
                  <span className="text-[11px] text-ink-3">{sec ? "结构示意" : "产品示意"}</span>
                </div>
                {sec ? (
                  <PipeSection dn={sec.dn} en={sec.en} sdr={sec.sdr} pn={sec.pn} className="w-full" />
                ) : (
                  <div className="flex min-h-[300px] flex-col items-center justify-center gap-3 px-6 text-center">
                    <PipeRing color="#12507F" size={96} />
                    <p className="text-[13px] leading-[1.9] text-ink-2">
                      具体规格与配置以
                      <a href="#spec" className="mx-1 text-brand hover:underline">
                        规格参数表
                      </a>
                      为准，选型可致电销售工程师。
                    </p>
                  </div>
                )}
                <div className="flex items-center justify-between border-t border-line px-2 pt-3 text-[11px] text-ink-3">
                  <span>
                    {sec ? `示例规格：DN${sec.dn} · ${sec.sdr} · ${sec.pn}` : `共 ${p.spec.rows.length} 种常规规格`}
                  </span>
                  <a href="#spec" className="text-brand hover:underline">
                    全部规格 →
                  </a>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 特点与应用 */}
      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-7">
            <p className="eyebrow">产品特点</p>
            <h2 className="h2 mt-2 text-ink">为什么这样设计</h2>
            <ul className="mt-6 space-y-3">
              {p.features.map((f, i) => (
                <li key={f} className="flex gap-3 rounded-xs border border-line p-4">
                  <span className="num shrink-0 text-[13px] font-semibold text-brand">0{i + 1}</span>
                  <span className="text-[14px] leading-relaxed text-ink-2">{f}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-5">
            <p className="eyebrow">典型应用</p>
            <h2 className="h2 mt-2 text-ink">适用场景</h2>
            <div className="mt-6 flex flex-wrap gap-2">
              {p.applications.map((a) => (
                <span key={a} className="rounded-xs border border-line bg-soft px-3 py-1.5 text-[13px] text-ink-2">
                  {a}
                </span>
              ))}
            </div>
            {relatedSolutions.length > 0 && (
              <>
                <h3 className="mt-8 text-[14px] font-semibold text-ink">相关解决方案</h3>
                <ul className="mt-3 space-y-2">
                  {relatedSolutions.map((s) => (
                    <li key={s.slug}>
                      <Link href={`/solutions/${s.slug}/`} className="group flex items-center justify-between rounded-xs border border-line px-4 py-2.5 text-[13px] hover:border-brand/40">
                        <span className="text-ink group-hover:text-brand">{s.name}</span>
                        <span className="text-ink-3 transition-transform group-hover:translate-x-1">→</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <div className="mt-8 rounded-xs bg-brand-tint p-5">
              <p className="text-[13px] font-semibold text-brand">需要选型建议？</p>
              <p className="mt-1 text-[13px] leading-relaxed text-ink-2">
                告诉我们的工程条件（管径、压力、埋深或敷设方式），我们给出材质、压力等级与壁厚的建议。
              </p>
              <a href={`tel:${site.phone}`} className="num mt-3 inline-block text-[16px] font-semibold text-brand">
                {site.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 规格表 */}
      <section id="spec" className="section scroll-mt-24 border-t border-line bg-soft">
        <div className="container-x">
          <div className="mb-6 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="eyebrow">SPECIFICATIONS</p>
              <h2 className="h2 mt-2 text-ink">规格参数表</h2>
              <p className="mt-2 text-[13px] text-ink-2">
                共 {p.spec.rows.length} 个规格组合，执行标准 {p.standard}；{p.spec.columns.some((c) => c.includes("米重")) ? "理论米重按密度估算，仅供选型参考。" : "规格与配置以订货确认为准。"}
              </p>
            </div>
            <p className="text-[12px] text-ink-3">支持按口径区间筛选 / 导出 CSV</p>
          </div>
          <SpecExplorer spec={p.spec} productName={p.name} />
        </div>
      </section>

      {/* 询价 */}
      <section id="inquiry" className="section scroll-mt-24">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="eyebrow">INQUIRY</p>
            <h2 className="h2 mt-2 text-ink">询价与技术支持</h2>
            <p className="mt-4 text-[14px] leading-[1.9] text-ink-2">
              填写需求后，如已接入在线接收会直接提交；未接入时会生成可复制的询价单。
              价格、供货周期与运输方式以双方实际确认及合同约定为准。
              如需技术沟通，请在留言中说明项目地点与工况。
            </p>
            <ul className="mt-6 space-y-3 text-[13px] text-ink-2">
              <li className="flex items-center gap-2">
                <span className="text-brand">☎</span>
                <a href={`tel:${site.phone}`} className="num font-semibold text-brand">
                  {site.phoneDisplay}
                </a>
                <span className="text-ink-3">（{site.contactName}）</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand">⌂</span>
                {site.address}
              </li>
              <li className="flex items-center gap-2">
                <span className="text-brand">◷</span>
                {site.hours}
              </li>
            </ul>
          </div>
          <div className="md:col-span-8">
            <div className="rounded-xs border border-line bg-white p-6 md:p-8">
              <InquiryForm defaultProduct={p.name} compact dnOptions={dnOptions} pnOptions={pnList} />
            </div>
          </div>
        </div>
      </section>

      {/* 同系列 */}
      {related.length > 0 && (
        <section className="section border-t border-line bg-soft">
          <div className="container-x">
            <div className="mb-6 flex items-end justify-between">
              <h2 className="h2 text-ink">同系列产品</h2>
              <Link href="/products/" className="text-[13px] text-brand hover:underline">
                全部产品 →
              </Link>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((r) => (
                <ProductCard key={r.slug} p={r} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
