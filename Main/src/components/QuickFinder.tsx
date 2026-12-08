"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { categories, products } from "@/content/products";

/** 首页「按用途 + 口径快速选型」入口：把用户的工程语言（做什么工程、多大口径）直接映射到产品 */
export default function QuickFinder() {
  const [cat, setCat] = useState("water-supply");
  const [dn, setDn] = useState("");

  const matched = useMemo(() => {
    const d = Number(dn);
    return products.filter((p) => {
      const inCat = p.category === cat;
      const inDn = !dn || (d >= p.dnRange[0] && d <= p.dnRange[1]);
      return inCat && inDn;
    });
  }, [cat, dn]);

  const catName = categories.find((c) => c.slug === cat)?.name.replace("系列", "").replace("检查井与配套", "检查井") ?? "";

  return (
    <div className="rounded-xs border border-line bg-white p-5 shadow-[0_18px_50px_-30px_rgba(17,24,39,0.3)] md:p-7">
      <div className="grid gap-4 md:grid-cols-12 md:items-end">
        <div className="md:col-span-5">
          <span className="mb-2 block text-[13px] text-ink-2">1. 选择工程用途</span>
          <div className="flex flex-wrap gap-2">
            {categories.slice(0, 6).map((c) => (
              <button
                key={c.slug}
                type="button"
                onClick={() => setCat(c.slug)}
                className={`rounded-xs border px-3 py-1.5 text-[13px] transition-colors ${
                  cat === c.slug ? "border-brand bg-brand text-white" : "border-line text-ink-2 hover:border-brand hover:text-brand"
                }`}
              >
                {c.name.replace("系列", "").replace("检查井与配套", "检查井")}
              </button>
            ))}
          </div>
        </div>
        <div className="md:col-span-4">
          <span className="mb-2 block text-[13px] text-ink-2">2. 输入口径 DN（可留空）</span>
          <div className="flex items-center gap-2">
            <input
              value={dn}
              onChange={(e) => setDn(e.target.value.replace(/[^\d]/g, ""))}
              inputMode="numeric"
              placeholder="例如 315"
              className="num h-11 w-32 rounded-xs border border-line px-3 text-[14px] outline-none focus:border-brand"
            />
            <span className="text-[12px] text-ink-3">留空显示该用途全部产品</span>
          </div>
        </div>
        <div className="md:col-span-3">
          <span className="mb-2 block text-[13px] text-ink-2">3. 匹配结果</span>
          <div className="flex h-11 items-center gap-2 rounded-xs border border-brand/15 bg-brand-tint px-4">
            <b className={`num text-[22px] leading-none ${matched.length > 0 ? "text-brand" : "text-ink-3"}`}>
              {matched.length}
            </b>
            <span className="text-[12.5px] text-ink-2">
              {matched.length === 0
                ? "未匹配到常备口径"
                : dn
                  ? `款可覆盖 DN${dn}`
                  : `款${catName}产品`}
            </span>
          </div>
        </div>
      </div>

      {matched.length > 0 ? (
        <div className="mt-5 overflow-hidden rounded-xs border border-line">
          <ul className="divide-y divide-line">
            {matched.slice(0, 4).map((p) => (
              <li key={p.slug}>
                <Link
                  href={`/products/${p.slug}/`}
                  className="group flex items-center gap-3 px-4 py-3 transition-colors hover:bg-brand-tint"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] text-ink group-hover:text-brand">{p.name}</span>
                    <span className="mt-0.5 block truncate text-[12px] text-ink-3">
                      {p.standard}
                      {(p.stiffness ?? p.pressure ?? []).length
                        ? ` · ${(p.stiffness ?? p.pressure ?? []).join(" / ")}`
                        : ""}
                    </span>
                  </span>
                  <span className="num shrink-0 text-[12px] text-ink-2">
                    {p.dnLabel ?? `DN${p.dnRange[0]}–${p.dnRange[1]}`}
                  </span>
                  <span className="shrink-0 text-[13px] text-line transition-all group-hover:translate-x-0.5 group-hover:text-brand">
                    →
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line bg-soft px-4 py-2.5">
            <span className="text-[12px] text-ink-3">
              {matched.length > 4
                ? `共 ${matched.length} 款，已显示前 4 款`
                : `共 ${matched.length} 款，已全部列出`}
            </span>
            <div className="flex items-center gap-4">
              <Link href="/products/specs/" className="text-[12.5px] text-ink-2 transition-colors hover:text-brand">
                按规格总表筛选
              </Link>
              <Link href={`/products/#${cat}`} className="text-[12.5px] text-brand hover:underline">
                查看{catName}全部规格 →
              </Link>
            </div>
          </div>
        </div>
      ) : (
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 rounded-xs border border-dashed border-line bg-soft px-4 py-3">
          <span className="text-[13px] text-ink-2">
            该用途下没有覆盖 DN{dn} 的常备产品，可放宽口径或直接电话选型。
          </span>
          <Link href="/contact/" className="text-[13px] text-brand hover:underline">
            联系我们选型 →
          </Link>
        </div>
      )}
    </div>
  );
}
