"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { categories } from "@/content/products";
import { solutions } from "@/content/solutions";
import { site } from "@/content/site";
import { seriesEn } from "@/content/site-en";
import Logo from "./Logo";

export default function Footer() {
  const pathname = usePathname() ?? "/";
  const isEn = pathname.startsWith("/en");
  const year = new Date().getFullYear();

  return (
    <footer className="relative overflow-hidden bg-brand-dark text-white/70">
      <div aria-hidden className="pointer-events-none absolute inset-0 opacity-40 hero-grid" />
      <div aria-hidden className="pointer-events-none absolute -right-24 top-0 h-72 w-72 rounded-full bg-brand-light/20 blur-3xl" />
      <div className="container-x relative grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <Logo variant="light" lang={isEn ? "en" : "zh"} />
          <p className="mt-5 max-w-sm text-[13px] leading-[1.9]">
            {isEn
              ? "Jiangxi Huijie supplies plastic pipes and fittings for water supply, drainage, inspection chambers, power and telecom ducts, and gas distribution. Product data is organised for project selection."
              : "江西惠洁管业科技有限公司，围绕给水、排水排污、检查井配套、电力通讯与燃气五大系列，把材质、口径、压力等级、环刚度和连接方式讲清楚。"}
          </p>
          <div className="mt-6 grid max-w-sm grid-cols-2 gap-px overflow-hidden rounded-xs border border-white/10 bg-white/10">
            <div className="bg-brand-dark/80 px-4 py-3">
              <p className="num text-[22px] font-semibold leading-none text-white">5</p>
              <p className="mt-1.5 text-[11px] text-white/50">{isEn ? "product series" : "大产品系列"}</p>
            </div>
            <div className="bg-brand-dark/80 px-4 py-3">
              <p className="num text-[22px] font-semibold leading-none text-white">DN20–3000</p>
              <p className="mt-1.5 text-[11px] text-white/50">{isEn ? "nominal size coverage" : "在列产品口径覆盖"}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Products" : "产品中心"}</h4>
          <ul className="space-y-2.5 text-[13px]">
            {(isEn ? seriesEn.map((s) => ({ slug: s.slug, name: s.en })) : categories).map((c) => (
              <li key={c.slug}>
                <Link href={isEn ? `/en/products/#${c.slug}` : `/products/#${c.slug}`} className="transition-colors hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={isEn ? "/en/products/" : "/products/specs/"} className="text-white/90 transition-colors hover:text-white">
                {isEn ? "Specification index" : "按规格浏览（总表）"}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Applications" : "应用与方案"}</h4>
          <ul className="space-y-2.5 text-[13px]">
            {(isEn
              ? ["Municipal water & sewer", "Building plumbing", "Power & telecom duct", "Gas distribution", "Irrigation", "Sponge city"]
              : solutions.map((s) => s.name)
            ).map((name, i) => (
              <li key={name}>
                <Link href={isEn ? "/en/products/" : `/solutions/${solutions[i]?.slug ?? ""}/`} className="transition-colors hover:text-white">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Contact" : "联系我们"}</h4>
          <ul className="space-y-3.5 text-[13px]">
            <li>
              <span className="block text-white/45">{isEn ? "Sales hotline" : "销售热线"}</span>
              <a href={`tel:${site.phone}`} className="num mt-0.5 block text-[22px] font-semibold tracking-wide text-white hover:text-white/80">
                {site.phoneDisplay}
              </a>
              <span className="mt-1 block text-[12px] text-white/45">{isEn ? "Contact: Mr. Jiang" : `联系人：${site.contactName}`}</span>
            </li>
            <li>
              <span className="block text-white/45">{isEn ? "Address" : "公司地址"}</span>
              <span className="mt-0.5 block leading-relaxed">
                {isEn
                  ? "North Side of Junshan Rongqi Ave., Yunshan EDZ, Yongxiu, Jiujiang, Jiangxi"
                  : site.address}
              </span>
            </li>
            <li>
              <span className="block text-white/45">{isEn ? "Service hours" : "服务时间"}</span>
              <span className="mt-0.5 block">{isEn ? "Mon–Sat 08:00–18:00 (GMT+8)" : site.hours}</span>
            </li>
            <li>
              <span className="flex flex-wrap gap-x-4 gap-y-1">
                <Link href={isEn ? "/en/contact/" : "/contact/"} className="text-white transition-colors hover:text-white/80">
                  {isEn ? "Send an inquiry" : "在线询价"}
                </Link>
                <Link href={isEn ? "/en/about/" : "/about/"} className="transition-colors hover:text-white">
                  {isEn ? "About us" : "公司简介"}
                </Link>
                <Link href={isEn ? "/en/cases/" : "/news/"} className="transition-colors hover:text-white">
                  {isEn ? "Projects" : "选型指南"}
                </Link>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>© {year} {isEn ? "Jiangxi Huijie Pipe Industry Technology Co., Ltd." : site.name} · {isEn ? "All rights reserved." : "保留所有权利"}</p>
          <p>{isEn ? "Product data is for selection guidance only and is subject to the signed contract and technical agreement." : "产品规格数据仅供选型参考，实际供货与验收以双方确认的合同及技术协议为准。"}</p>
        </div>
      </div>
    </footer>
  );
}
