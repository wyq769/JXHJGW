"use client";

import Link from "next/link";
import { useState } from "react";
import { products } from "@/content/products";

const DNs = [20, 50, 110, 160, 250, 315, 400, 630, 800, 1200, 2000, 3000];
const MAX_DN = 3000;
const MAX_R = 44;
const BASELINE = 206;
const W = 1180;

const marks = DNs.map((dn, i) => ({
  dn,
  r: Math.max(3.2, MAX_R * Math.sqrt(dn / MAX_DN)),
  x: 44 + (i * (W - 88)) / (DNs.length - 1),
}));

function covering(dn: number) {
  return products.filter((p) => p.dnRange[0] <= dn && dn <= p.dnRange[1]);
}

export default function BoreChart() {
  const [active, setActive] = useState(315);
  const list = covering(active);
  const top = list.slice(0, 3);

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_260px] lg:gap-12">
      <div>
        <svg
          viewBox={`0 0 ${W} 248`}
          className="w-full"
          role="img"
          aria-label="惠洁管业常用公称口径谱：DN20 至 DN3000，圆面积为口径等比，悬停可查看覆盖该口径的产品"
        >
          <defs>
            <linearGradient id="boreFill" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E6FA8" stopOpacity="0.16" />
              <stop offset="100%" stopColor="#12507F" stopOpacity="0.05" />
            </linearGradient>
          </defs>
          <line x1="0" y1={BASELINE} x2={W} y2={BASELINE} stroke="#CFD9E4" strokeWidth="1" />
          {marks.map((m) => {
            const isActive = m.dn === active;
            return (
              <g key={m.dn} onMouseEnter={() => setActive(m.dn)} onClick={() => setActive(m.dn)} className="cursor-pointer">
                <rect x={m.x - 30} y={12} width="60" height={BASELINE - 6} fill="transparent" />
                <circle
                  cx={m.x}
                  cy={BASELINE - m.r}
                  r={m.r}
                  fill={isActive ? "rgba(18,80,127,0.22)" : "url(#boreFill)"}
                  stroke={isActive ? "#12507F" : "#7FA6C4"}
                  strokeWidth={isActive ? 1.6 : 1}
                />
                <text
                  x={m.x}
                  y={BASELINE + 20}
                  textAnchor="middle"
                  fontSize="10.5"
                  fill={isActive ? "#0B3557" : "#5B6672"}
                  fontWeight={isActive ? 600 : 400}
                >
                  {m.dn}
                </text>
              </g>
            );
          })}
        </svg>
        <p className="mt-2 text-[11.5px] text-ink-3">
          圆面积为口径等比（按 √DN 缩放），不代表壁厚与重量。悬停或点击查看覆盖该口径的产品。
        </p>
      </div>

      <div className="panel-soft flex flex-col p-5">
        <p className="eyebrow">当前口径</p>
        <p className="num mt-2 text-[34px] font-bold leading-none text-brand-dark">DN{active}</p>
        <p className="mt-1.5 text-[12.5px] text-ink-2">
          {list.length > 0 ? `${list.length} 款在列产品覆盖` : "暂无在列产品覆盖，可致电核对其他规格"}
        </p>
        <ul className="mt-4 space-y-2 border-t border-line pt-3">
          {top.map((p) => (
            <li key={p.slug}>
              <Link href={`/products/${p.slug}/`} className="group flex items-start gap-1.5 text-[12.5px] leading-[1.6] text-ink-2 hover:text-brand">
                <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-brand/60" />
                <span className="group-hover:underline">{p.name}</span>
              </Link>
            </li>
          ))}
          {list.length > 3 && <li className="text-[11.5px] text-ink-3">…另有 {list.length - 3} 款</li>}
        </ul>
        <Link href="/products/specs/" className="mt-auto pt-4 text-[12.5px] text-brand hover:underline">
          按规格总表筛选 &rarr;
        </Link>
      </div>
    </div>
  );
}
