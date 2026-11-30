import { categories, products } from "./products";

export type SpecRow = {
  id: string;
  product: string;
  slug: string;
  series: string;
  material: string;
  standard: string;
  spec: string;
  dn: number | null;
  en: number | null;
  grade: string;
  extra: string;
};

const toNum = (v: unknown): number | null => {
  if (typeof v === "number") return Number.isFinite(v) ? v : null;
  const m = String(v ?? "").match(/\d+(?:\.\d+)?/);
  return m ? Number(m[0]) : null;
};

const sizeOf = (label: string): number | null => toNum(label);

const seriesName = (slug: string) => categories.find((c) => c.slug === slug)?.name ?? "";

const GRADE_KEYS = ["压力", "环刚度", "承载", "等级"];

export const specRows: SpecRow[] = products.flatMap((p) =>
  p.spec.rows.map((row, ri) => {
    const cols = p.spec.columns;
    const cells = row.map((v) => String(v ?? "").trim());
    const idxOf = (keys: string[]) => cols.findIndex((c) => keys.some((k) => c.includes(k)));
    const specIdx = 0;
    const dnIdx = idxOf(["外径"]);
    const enIdx = idxOf(["壁厚"]);
    const gradeIdx = idxOf(GRADE_KEYS);
    const used = new Set<number>([specIdx, dnIdx, enIdx, gradeIdx].filter((i) => i >= 0));
    const rawSpec = cells[specIdx] || "-";
    const spec = /^\d+(?:\.\d+)?$/.test(rawSpec) ? `DN${rawSpec}` : rawSpec;
    const dn = dnIdx >= 0 ? toNum(cells[dnIdx]) : sizeOf(spec);
    return {
      id: `${p.slug}-${ri}`,
      product: p.name,
      slug: p.slug,
      series: seriesName(p.category),
      material: p.material,
      standard: p.standard,
      spec,
      dn,
      en: enIdx >= 0 ? toNum(cells[enIdx]) : null,
      grade: gradeIdx >= 0 ? cells[gradeIdx] : "",
      extra: cols
        .map((c, i) => (used.has(i) ? "" : `${c} ${cells[i]}`))
        .filter(Boolean)
        .join(" · "),
    };
  }),
);

const uniq = (arr: string[]) => Array.from(new Set(arr)).filter(Boolean);

export const specMaterials = uniq(specRows.map((r) => r.material)).sort();

export const specGrades = uniq(
  specRows
    .flatMap((r) => r.grade.split(/[\/、,，]/).map((s) => s.trim()))
    .filter((s) => s.length > 0 && s.length <= 8),
).sort((a, b) => a.localeCompare(b, "zh-CN", { numeric: true }));

const nums = specRows.map((r) => r.dn).filter((n): n is number => typeof n === "number");
const ens = specRows.map((r) => r.en).filter((n): n is number => typeof n === "number");

export const specDnRange: [number, number] = [Math.min(...nums), Math.max(...nums)];
export const specEnRange: [number, number] = [Math.min(...ens), Math.max(...ens)];
export const specTotal = specRows.length;
