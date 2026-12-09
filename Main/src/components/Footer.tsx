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
    <footer className="bg-brand-dark text-white/70">
      <div className="container-x grid gap-10 py-14 md:grid-cols-12 md:py-16">
        <div className="md:col-span-4">
          <Logo variant="light" lang={isEn ? "en" : "zh"} />
          <p className="mt-5 max-w-xs text-[13px] leading-[1.9]">
            {isEn
              ? "Plastic pipe manufacturing for water supply, drainage, inspection chambers, power & telecom duct and gas distribution — full-range specifications for municipal and building projects."
              : "专注塑料管道制造，覆盖给水、排水排污、检查井配套、电力通讯与燃气五大系列，为市政与建筑项目提供可查规格的管材配置。"}
          </p>
          <div className="mt-6 flex items-center gap-4">
            <div className="flex h-[92px] w-[92px] items-center justify-center rounded-xs border border-dashed border-white/25 p-2 text-center text-[10px] leading-tight text-white/50">
              {isEn ? "WeChat QR" : "微信二维码"}
              <br />
              {isEn ? "to upload" : "待上传"}
            </div>
            <div className="text-[12px] leading-relaxed">
              <p className="text-white">{isEn ? "Scan for technical support" : "微信扫码 · 技术选型咨询"}</p>
              <p className="mt-1 text-white/50">{isEn ? "Reply within 30 min on workdays" : "工作日 30 分钟内响应"}</p>
            </div>
          </div>
        </div>

        <div className="md:col-span-3">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Products" : "产品中心"}</h4>
          <ul className="space-y-2 text-[13px]">
            {(isEn ? seriesEn.map((s) => ({ slug: s.slug, name: s.en })) : categories).map((c) => (
              <li key={c.slug}>
                <Link href={isEn ? "/en/products/" : `/products/#${c.slug}`} className="hover:text-white">
                  {c.name}
                </Link>
              </li>
            ))}
            <li>
              <Link href={isEn ? "/en/products/" : "/products/specs/"} className="hover:text-white">
                {isEn ? "Specification index" : "按规格浏览（总表）"}
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Applications" : "解决方案"}</h4>
          <ul className="space-y-2 text-[13px]">
            {(isEn
              ? ["Municipal water & sewer", "Building plumbing", "Power & telecom duct", "Gas distribution", "Irrigation", "Sponge city"]
              : solutions.map((s) => s.name)
            ).map((name, i) => (
              <li key={name}>
                <Link href={isEn ? "/en/products/" : `/solutions/${solutions[i]?.slug ?? ""}/`} className="hover:text-white">
                  {name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h4 className="mb-4 text-[14px] font-semibold text-white">{isEn ? "Contact" : "联系我们"}</h4>
          <ul className="space-y-3 text-[13px]">
            <li>
              <span className="block text-white/40">{isEn ? "Sales hotline" : "销售热线"}</span>
              <a href={`tel:${site.phone}`} className="num text-[18px] font-semibold text-white hover:text-white/80">
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <span className="block text-white/40">{isEn ? "Address" : "公司地址"}</span>
              <span className="leading-relaxed">
                {isEn
                  ? "Yunshan EDZ, Yongxiu County, Jiujiang, Jiangxi, China"
                  : "江西省九江市永修县云山经济开发区军山荣棋大道北侧6号"}
              </span>
            </li>
            <li>
              <span className="block text-white/40">{isEn ? "About" : "关于"}</span>
              <span className="flex flex-wrap gap-x-3">
                <Link href={isEn ? "/en/about/" : "/about/"} className="hover:text-white">
                  {isEn ? "Company" : "公司简介"}
                </Link>
                <Link href={isEn ? "/en/cases/" : "/news/"} className="hover:text-white">
                  {isEn ? "Projects" : "新闻资讯"}
                </Link>
                <Link href={isEn ? "/en/contact/" : "/careers/"} className="hover:text-white">
                  {isEn ? "Contact" : "加入我们"}
                </Link>
              </span>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-2 py-5 text-[12px] text-white/45 md:flex-row md:items-center md:justify-between">
          <p>
            © {year} {isEn ? "Jiangxi Huijie Pipe Industry Technology Co., Ltd." : site.name} ·{" "}
            {isEn ? "All rights reserved" : "保留所有权利"}
          </p>
          <p className="flex flex-wrap items-center gap-3">
            <span>赣ICP备XXXXXXXX号</span>
            <Link href={isEn ? "/en/contact/" : "/contact/"} className="hover:text-white/70">
              {isEn ? "Business licence" : "营业执照公示"}
            </Link>
            <span>{isEn ? "Specifications subject to contract" : "本网站内容以实际合同与技术协议为准"}</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
