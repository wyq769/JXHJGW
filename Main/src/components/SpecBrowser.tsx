"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import type { SpecRow } from "@/content/specIndex";

type Props = {
  rows: SpecRow[];
  materials: string[];
  grades: string[];
  dnRange: [number, number];
  enRange: [number, number];
};

const PAGE = 60;

export default function SpecBrowser({ rows, materials, grades, dnRange, enRange }: Props) {
  const [material, setMaterial] = useState("all");
  const [grade, setGrade] = useState("all");
  const [dnMin, setDnMin] = useState("");
  const [dnMax, setDnMax] = useState("");
  const [enMin, setEnMin] = useState("");
  const [enMax, setEnMax] = useState("");
  const [kw, setKw] = useState("");
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    const lo = dnMin === "" ? null : Number(dnMin);
    const hi = dnMax === "" ? null : Number(dnMax);
    const elo = enMin === "" ? null : Number(enMin);
    const ehi = enMax === "" ? null : Number(enMax);
    const k = kw.trim().toLowerCase();
    return rows.filter((r) => {
      if (material !== "all" && r.material !== material) return false;
      if (grade !== "all" && !r.grade.includes(grade)) return false;
      if (lo !== null && (r.dn === null || r.dn < lo)) return false;
      if (hi !== null && (r.dn === null || r.dn > hi)) return false;
      if (elo !== null && (r.en === null || r.en < elo)) return false;
      if (ehi !== null && (r.en === null || r.en > ehi)) return false;
      if (k) {
        const hay = `${r.product} ${r.material} ${r.spec} ${r.grade} ${r.standard}`.toLowerCase();
        if (!hay.includes(k)) return false;
      }
      return true;
    });
  }, [rows, material, grade, dnMin, dnMax, enMin, enMax, kw]);

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE));
  const current = Math.min(page, pages - 1);
  const view = filtered.slice(current * PAGE, current * PAGE + PAGE);

  const reset = () => {
    setMaterial("all");
    setGrade("all");
    setDnMin("");
    setDnMax("");
    setEnMin("");
    setEnMax("");
    setKw("");
    setPage(0);
  };

  const exportCsv = () => {
    const head = ["系列", "产品", "材料", "规格", "外径 mm", "壁厚 mm", "压力/环刚度", "其他", "执行标准"];
    const lines = filtered.map((r) =>
      [r.series, r.product, r.material, r.spec, r.dn ?? "", r.en ?? "", r.grade, r.extra, r.standard]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(","),
    );
    const blob = new Blob([`\uFEFF${head.join(",")}\n${lines.join("\n")}`], { type: "text/csv;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "惠洁管业-规格总表.csv";
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[268px_1fr]">
      <aside className="lg:sticky lg:top-24 lg:self-start">
        <div className="card p-5">
          <div className="flex items-center justify-between">
            <p className="text-[13px] font-semibold text-ink">筛选条件</p>
            <button type="button" onClick={reset} className="text-[12px] text-brand hover:underline">
              重置
            </button>
          </div>

          <label className="mt-4 block text-[12px] text-ink-3">材料</label>
          <select
            value={material}
            onChange={(e) => {
              setMaterial(e.target.value);
              setPage(0);
            }}
            className="mt-1.5 w-full rounded-xs border border-line bg-white px-3 py-2 text-[13px] text-ink outline-none focus:border-brand"
          >
            <option value="all">全部材料</option>
            {materials.map((m) => (
              <option key={m} value={m}>
                {m}
              </option>
            ))}
          </select>

          <label className="mt-4 block text-[12px] text-ink-3">压力 / 环刚度 / 承载等级</label>
          <select
            value={grade}
            onChange={(e) => {
              setGrade(e.target.value);
              setPage(0);
            }}
            className="mt-1.5 w-full rounded-xs border border-line bg-white px-3 py-2 text-[13px] text-ink outline-none focus:border-brand"
          >
            <option value="all">全部等级</option>
            {grades.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>

          <label className="mt-4 block text-[12px] text-ink-3">
            外径 mm（{dnRange[0]}–{dnRange[1]}）
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              inputMode="numeric"
              value={dnMin}
              onChange={(e) => {
                setDnMin(e.target.value.replace(/[^\d.]/g, ""));
                setPage(0);
              }}
              placeholder="最小"
              className="num w-full rounded-xs border border-line px-2.5 py-2 text-[13px] outline-none focus:border-brand"
            />
            <span className="text-ink-3">—</span>
            <input
              inputMode="numeric"
              value={dnMax}
              onChange={(e) => {
                setDnMax(e.target.value.replace(/[^\d.]/g, ""));
                setPage(0);
              }}
              placeholder="最大"
              className="num w-full rounded-xs border border-line px-2.5 py-2 text-[13px] outline-none focus:border-brand"
            />
          </div>

          <label className="mt-4 block text-[12px] text-ink-3">
            壁厚 mm（{enRange[0]}–{enRange[1]}）
          </label>
          <div className="mt-1.5 flex items-center gap-2">
            <input
              inputMode="numeric"
              value={enMin}
              onChange={(e) => {
                setEnMin(e.target.value.replace(/[^\d.]/g, ""));
                setPage(0);
              }}
              placeholder="最小"
              className="num w-full rounded-xs border border-line px-2.5 py-2 text-[13px] outline-none focus:border-brand"
            />
            <span className="text-ink-3">—</span>
            <input
              inputMode="numeric"
              value={enMax}
              onChange={(e) => {
                setEnMax(e.target.value.replace(/[^\d.]/g, ""));
                setPage(0);
              }}
              placeholder="最大"
              className="num w-full rounded-xs border border-line px-2.5 py-2 text-[13px] outline-none focus:border-brand"
            />
          </div>

          <label className="mt-4 block text-[12px] text-ink-3">关键字</label>
          <input
            value={kw}
            onChange={(e) => {
              setKw(e.target.value);
              setPage(0);
            }}
            placeholder="产品 / 规格 / 标准"
            className="mt-1.5 w-full rounded-xs border border-line px-3 py-2 text-[13px] outline-none focus:border-brand"
          />

          <p className="mt-4 text-[11px] leading-[1.7] text-ink-3">
            外径与壁厚筛选仅对按口径供货的管材生效；管件、井盖、水表箱等按规格/尺寸供货，填了数值条件时会自动隐藏。
          </p>
        </div>
      </aside>

      <div className="min-w-0">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-[13px] text-ink-2">
            共 <span className="num font-semibold text-ink">{filtered.length}</span> 条规格
            {pages > 1 ? <span className="text-ink-3">（第 {current + 1} / {pages} 页）</span> : null}
          </p>
          <button
            type="button"
            onClick={exportCsv}
            className="rounded-xs border border-line bg-white px-3 py-1.5 text-[12px] text-ink-2 transition-colors hover:border-brand hover:text-brand"
          >
            导出 CSV
          </button>
        </div>

        <div className="mt-3 overflow-x-auto rounded-xs border border-line bg-white">
          <table className="spec-table w-full min-w-[760px] text-left">
            <thead>
              <tr>
                <th>系列 / 产品</th>
                <th>材料</th>
                <th>规格</th>
                <th className="text-right">外径 mm</th>
                <th className="text-right">壁厚 mm</th>
                <th>压力 / 环刚度</th>
                <th className="hidden xl:table-cell">其他参数</th>
                <th className="text-right">详情</th>
              </tr>
            </thead>
            <tbody>
              {view.map((r) => (
                <tr key={r.id}>
                  <td>
                    <Link href={`/products/${r.slug}/`} className="font-medium text-ink hover:text-brand">
                      {r.product}
                    </Link>
                    <p className="mt-0.5 text-[11px] text-ink-3">{r.series}</p>
                  </td>
                  <td className="whitespace-nowrap text-ink-2">{r.material}</td>
                  <td className="num whitespace-nowrap text-ink">{r.spec}</td>
                  <td className="num text-right text-ink">{r.dn ?? "—"}</td>
                  <td className="num text-right text-ink">{r.en ?? "—"}</td>
                  <td className="whitespace-nowrap text-ink-2">{r.grade || "—"}</td>
                  <td className="hidden text-[12px] text-ink-3 xl:table-cell">{r.extra || "—"}</td>
                  <td className="text-right">
                    <Link href={`/products/${r.slug}/#spec`} className="text-[12px] text-brand hover:underline">
                      规格表 →
                    </Link>
                  </td>
                </tr>
              ))}
              {view.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-10 text-center text-[13px] text-ink-3">
                    没有符合条件的规格，试着放宽外径/壁厚范围或清空材料筛选。
                  </td>
                </tr>
              ) : null}
            </tbody>
          </table>
        </div>

        {pages > 1 ? (
          <div className="mt-4 flex items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => setPage(Math.max(0, current - 1))}
              disabled={current === 0}
              className="rounded-xs border border-line bg-white px-3 py-1.5 text-[12px] text-ink-2 disabled:opacity-40"
            >
              上一页
            </button>
            <span className="num text-[12px] text-ink-3">
              {current + 1} / {pages}
            </span>
            <button
              type="button"
              onClick={() => setPage(Math.min(pages - 1, current + 1))}
              disabled={current >= pages - 1}
              className="rounded-xs border border-line bg-white px-3 py-1.5 text-[12px] text-ink-2 disabled:opacity-40"
            >
              下一页
            </button>
          </div>
        ) : null}
      </div>
    </div>
  );
}
