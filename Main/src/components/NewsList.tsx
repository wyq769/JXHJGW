"use client";

import Link from "next/link";
import { useState } from "react";
import type { NewsItem } from "@/content/news";

const cats = ["全部", "选型指南", "标准解读", "采购核对"] as const;

export default function NewsList({ items }: { items: NewsItem[] }) {
  const [active, setActive] = useState<(typeof cats)[number]>("全部");
  const visible = active === "全部" ? items : items.filter((item) => item.category === active);

  return (
    <>
      <div className="flex flex-wrap gap-2" role="group" aria-label="按内容类型筛选">
        {cats.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={`rounded-xs border px-3 py-1.5 text-[12.5px] transition ${
              active === c ? "border-brand bg-brand text-white" : "border-line text-ink-2 hover:border-brand/45 hover:text-brand"
            }`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="mt-8 grid gap-x-12 border-t border-line md:grid-cols-2">
        {visible.map((n, index) => (
          <Link
            key={n.slug}
            href={`/news/${n.slug}/`}
            className="group grid gap-3 border-b border-line py-7 md:grid-cols-12 md:items-start"
          >
            <div className="md:col-span-4">
              <p className="num text-[12px] uppercase tracking-[0.1em] text-ink-3">
                {String(index + 1).padStart(2, "0")} / {n.date}
              </p>
              <p className="mt-2 inline-flex rounded-full bg-brand-tint px-2.5 py-1 text-[11px] font-medium text-brand">{n.category}</p>
            </div>
            <div className="md:col-span-8">
              <h2 className="text-[17px] font-semibold leading-[1.65] text-ink transition group-hover:text-brand">{n.title}</h2>
              <p className="mt-2 text-[13px] leading-[1.9] text-ink-2">{n.summary}</p>
              <span className="mt-3 inline-block text-[12.5px] font-medium text-brand">
                阅读全文 <span aria-hidden className="inline-block transition-transform group-hover:translate-x-1">→</span>
              </span>
            </div>
          </Link>
        ))}
      </div>
    </>
  );
}
