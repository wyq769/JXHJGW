import type { ReactNode } from "react";

/**
 * 产品图形示意：按管材/配套件的结构特点绘制纯 SVG 小图。
 * 仅用于辅助识别结构，不替代实物资料图、规格表或工程图纸。
 */

const C = {
  navy: "#12507F",
  deep: "#0B3557",
  blue: "#2B6FD4",
  sky: "#58A6E0",
  ice: "#EAF4FC",
  paper: "#F7FAFD",
  grid: "#DCE8F2",
  ink: "#526B80",
  line: "#9AB2C5",
  gold: "#F2B84B",
  copper: "#D9772E",
  green: "#2E9E6B",
  greenDark: "#176B50",
  silver: "#C7D3DE",
};

type Tone = {
  tone: string;
  bore: string;
  label: string;
  stripe?: string;
  ripple?: boolean;
};

const solidTones: Record<string, Tone> = {
  "pe-water-pipe": { tone: "#2B6FD4", bore: "#DDF1FF", label: "PE100 给水管材单层实壁截面示意", ripple: true },
  "pe-gas-pipe": { tone: "#1E5FB8", bore: "#EEF7FF", label: "PE100 燃气管材截面示意", stripe: "#F2B84B" },
  "mpp-power-pipe": { tone: "#C4552B", bore: "#FFF3E9", label: "MPP 电力护套管截面示意" },
  "cpvc-power-pipe": { tone: "#D08A2C", bore: "#FFF6E8", label: "CPVC 电力护套管截面示意" },
};

const labels: Record<string, string> = {
  "pe-water-fitting": "PE 给水管件 · 热熔承插弯头示意",
  "electrofusion-fitting": "电熔管件 · 内置电热丝示意",
  "steel-wire-pe-pipe": "钢丝网骨架聚乙烯复合管 · 银色钢丝增强层示意",
  "steel-band-pe-pipe": "孔网钢带聚乙烯复合管 · 冲孔钢带增强层示意",
  "hdpe-double-wall-corrugated": "HDPE 双壁波纹管 · 外层波纹内层光滑示意",
  "pp-hm-corrugated": "PP-HM 双壁波纹管 · 外层波纹内层光滑示意",
  "hdpe-wound-structure-b": "HDPE 缠绕结构壁增强管 B 型 · 中空结构壁示意",
  "hdpe-manhole-shaft": "HDPE 中空缠绕井筒管 · 中空壁井筒示意",
  "plastic-inspection-well": "塑料检查井 · 井筒与水平管道连接示意",
  "well-fittings": "检查井配件 · 变径接头与密封配套示意",
  "composite-cover": "SMC 复合材料井盖 · 圆形防滑井盖示意",
  "water-meter-box": "集成式水表箱 · 多路水表集成示意",
  "seven-hole-pipe": "HDPE 七孔梅花管 · 七孔子管截面示意",
  "carbon-corrugated-duct": "穿线碳素波纹管 · 柔性单壁波纹示意",
};

function corrugatedRing(cx: number, cy: number, base: number, amplitude: number, waves: number) {
  const steps = waves * 8;
  let d = "";
  for (let i = 0; i < steps; i += 1) {
    const angle = (i / steps) * Math.PI * 2;
    const radius = base + amplitude * Math.sin(waves * angle);
    const x = cx + radius * Math.cos(angle);
    const y = cy + radius * Math.sin(angle);
    d += `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  return `${d}Z`;
}

function Frame({
  id,
  slug,
  compact,
  className,
  children,
}: {
  id: string;
  slug: string;
  compact: boolean;
  className: string;
  children: ReactNode;
}) {
  const label = compact ? undefined : (labels[slug] ?? "产品结构示意");
  return (
    <svg
      viewBox="0 0 480 260"
      xmlns="http://www.w3.org/2000/svg"
      className={`h-full w-full ${className}`}
      role={compact ? undefined : "img"}
      aria-label={label}
      aria-hidden={compact ? true : undefined}
      focusable="false"
      preserveAspectRatio="xMidYMid meet"
    >
      {!compact && (
        <>
          <defs>
            <pattern id={`${id}-grid`} width="20" height="20" patternUnits="userSpaceOnUse">
              <path d="M20 0H0V20" fill="none" stroke={C.grid} strokeWidth="0.7" />
            </pattern>
          </defs>
          <rect x="3" y="3" width="474" height="254" rx="12" fill={C.paper} stroke="#DDE8F1" />
          <rect x="3" y="3" width="474" height="254" rx="12" fill={`url(#${id}-grid)`} opacity="0.62" />
          <path
            d="M18 31V18H31M449 18H462V31M18 229V242H31M462 229V242H449"
            fill="none"
            stroke="#A7BCCF"
            strokeWidth="1.2"
          />
        </>
      )}
      {children}
    </svg>
  );
}

function SoftShadow({ cx = 240, cy = 218, rx = 102 }: { cx?: number; cy?: number; rx?: number }) {
  return <ellipse cx={cx} cy={cy} rx={rx} ry="10" fill={C.deep} opacity="0.08" />;
}

export default function ProductSchematic({
  slug,
  compact = false,
  className = "",
}: {
  slug: string;
  compact?: boolean;
  className?: string;
}) {
  const id = `ps-${slug}`;
  const heading = (name: string) => (
    <g fontSize="10.5" fill={C.ink} fontWeight="500">
      <text x="240" y="247" textAnchor="middle">
        {name}
      </text>
    </g>
  );

  const solid = solidTones[slug];
  if (solid) {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <SoftShadow cx={240} cy={216} rx={82} />
        <g>
          <circle cx="240" cy="124" r="94" fill="none" stroke="#D5E3EF" strokeWidth="1" />
          <circle cx="240" cy="124" r="82" fill="none" stroke={solid.tone} strokeWidth="24" />
          <circle cx="240" cy="124" r="92" fill="none" stroke="#FFFFFF" strokeWidth="1.2" opacity="0.46" />
          <circle cx="240" cy="124" r="70.5" fill="none" stroke="#FFFFFF" strokeWidth="1.4" opacity="0.38" />
          <circle cx="240" cy="124" r="68" fill={solid.bore} />
          {solid.stripe && (
            <circle
              cx="240"
              cy="124"
              r="82"
              fill="none"
              stroke={solid.stripe}
              strokeWidth="5"
              strokeLinecap="round"
              strokeDasharray="76 18"
              transform="rotate(-35 240 124)"
            />
          )}
          {solid.ripple && (
            <g fill="none" stroke="#58A6E0" strokeWidth="2" strokeLinecap="round" opacity="0.7">
              <path d="M211 136c7-5 13-5 20 0s13 5 20 0" />
              <path d="M218 146c5-3 10-3 15 0s10 4 16 0" opacity="0.55" />
            </g>
          )}
        </g>
      </Frame>
    );
  }

  if (slug === "pe-water-fitting") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4B9BDD" />
            <stop offset="55%" stopColor="#1E5FB8" />
            <stop offset="100%" stopColor="#0B3557" />
          </linearGradient>
        </defs>
        <SoftShadow cx={226} cy={222} rx={112} />
        {/* 弯头主体与内流道 */}
        <path
          d="M146 96H214Q279 96 279 160V198"
          fill="none"
          stroke={`url(#${id}-body)`}
          strokeWidth="52"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M146 96H214Q279 96 279 160V198"
          fill="none"
          stroke="#E8F4FF"
          strokeWidth="24"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M144 96H214Q279 96 279 160V200"
          fill="none"
          stroke="#7EBDEA"
          strokeWidth="2.2"
          strokeDasharray="5 8"
          strokeLinecap="round"
          opacity="0.85"
        />
        {/* 两端承插口 */}
        <g fill="none" strokeLinecap="round">
          <path d="M139 73V119" stroke="#9DD3F7" strokeWidth="4" opacity="0.9" />
          <path d="M150 70V122" stroke="#D5ECFC" strokeWidth="2" opacity="0.7" />
          <path d="M256 197H302" stroke="#9DD3F7" strokeWidth="4" opacity="0.9" />
          <path d="M258 208H301" stroke="#D5ECFC" strokeWidth="2" opacity="0.7" />
        </g>
        <circle cx="146" cy="96" r="3.4" fill="#F2B84B" opacity="0.95" />
        {!compact && heading("PE100 同质管件 · 热熔承插一体连接")}
      </Frame>
    );
  }

  if (slug === "electrofusion-fitting") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#4C98D6" />
            <stop offset="45%" stopColor="#1C5FAE" />
            <stop offset="100%" stopColor="#0A3156" />
          </linearGradient>
          <linearGradient id={`${id}-pin`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#F2F6F9" />
            <stop offset="55%" stopColor="#B7C5D1" />
            <stop offset="100%" stopColor="#8093A3" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={199} rx={142} />
        <rect x="92" y="82" width="296" height="94" rx="33" fill={`url(#${id}-body)`} stroke="#0A2D4F" strokeWidth="1.5" />
        <rect x="103" y="108" width="274" height="42" rx="21" fill="#EAF5FF" stroke="#B5D7F1" strokeWidth="1.5" />
        <path d="M118 91H350" fill="none" stroke="#FFFFFF" strokeOpacity="0.24" strokeWidth="3" strokeLinecap="round" />
        {/* 红铜色电热丝 */}
        <g fill="none" stroke={C.copper} strokeWidth="3.4" strokeLinecap="round">
          {[159, 194, 229, 264, 299, 334].map((x) => (
            <ellipse key={x} cx={x} cy="129" rx="9" ry="34" />
          ))}
        </g>
        {/* 接线柱 */}
        <g>
          <path d="M204 82V61M282 82V61" stroke={C.copper} strokeWidth="3.5" strokeLinecap="round" />
          <rect x="197" y="45" width="14" height="28" rx="4" fill={`url(#${id}-pin)`} stroke="#64798A" strokeWidth="1.2" />
          <rect x="275" y="45" width="14" height="28" rx="4" fill={`url(#${id}-pin)`} stroke="#64798A" strokeWidth="1.2" />
          <circle cx="204" cy="46" r="5" fill="#E9F0F6" stroke="#64798A" strokeWidth="1.2" />
          <circle cx="282" cy="46" r="5" fill="#E9F0F6" stroke="#64798A" strokeWidth="1.2" />
        </g>
        {/* 通电标识 */}
        <g transform="translate(358 54)">
          <circle r="17" fill="#FFF4E6" stroke="#F0B05D" strokeWidth="1.2" />
          <path d="M1.8-10L-6 1.5H-0.5L-2.2 10L6-2.5H0.4L1.8-10Z" fill={C.copper} />
        </g>
        {!compact && heading("内置电热丝 · 通电熔接成型")}
      </Frame>
    );
  }

  if (slug === "steel-wire-pe-pipe" || slug === "steel-band-pe-pipe") {
    const wire = slug === "steel-wire-pe-pipe";
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-shell`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#58A6E0" />
            <stop offset="42%" stopColor="#236DB7" />
            <stop offset="100%" stopColor="#0A3156" />
          </linearGradient>
          <linearGradient id={`${id}-steel`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#F5F8FA" />
            <stop offset="42%" stopColor="#CAD5DE" />
            <stop offset="100%" stopColor="#8C9DAA" />
          </linearGradient>
          <clipPath id={`${id}-window`}>
            <rect x="158" y="90" width="164" height="82" rx="14" />
          </clipPath>
          {wire ? (
            <pattern id={`${id}-mesh`} width="17" height="17" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
              <rect width="17" height="17" fill="#103A5C" />
              <path d="M0 0H17M0 0V17" fill="none" stroke="#D7E0E8" strokeWidth="2.5" />
              <path d="M1.8 0V17M0 1.8H17" fill="none" stroke="#FFFFFF" strokeOpacity="0.42" strokeWidth="0.8" />
            </pattern>
          ) : (
            <pattern id={`${id}-mesh`} width="34" height="32" patternUnits="userSpaceOnUse">
              <rect width="34" height="32" fill="#D2DCE4" />
              <ellipse cx="8" cy="8" rx="4.2" ry="2.4" fill="#123957" />
              <ellipse cx="25" cy="8" rx="4.2" ry="2.4" fill="#123957" />
              <ellipse cx="17" cy="23" rx="4.2" ry="2.4" fill="#123957" />
            </pattern>
          )}
        </defs>
        <SoftShadow cx={240} cy={207} rx={158} />
        {/* 内外 PE 壳与管腔 */}
        <rect x="62" y="66" width="356" height="124" rx="62" fill={`url(#${id}-shell)`} stroke="#0A2D4F" strokeWidth="1.8" />
        <path d="M92 84H326" fill="none" stroke="#FFFFFF" strokeOpacity="0.22" strokeWidth="4" strokeLinecap="round" />
        <ellipse cx="88" cy="128" rx="15" ry="44" fill="#236DB7" opacity="0.7" />
        <ellipse cx="88" cy="128" rx="10" ry="31" fill="#0C3658" opacity="0.64" />
        <ellipse cx="392" cy="128" rx="15" ry="44" fill="#082B4C" opacity="0.64" />
        {/* 剖开显示增强层 */}
        <g clipPath={`url(#${id}-window)`}>
          <rect x="158" y="90" width="164" height="82" fill={wire ? "#103A5C" : `url(#${id}-steel)`} />
          <rect x="158" y="90" width="164" height="82" fill={`url(#${id}-mesh)`} />
          {wire ? (
            <path d="M170 172L311 90" stroke="#FFFFFF" strokeOpacity="0.14" strokeWidth="18" />
          ) : (
            <>
              <path d="M158 100H322M158 162H322" stroke="#FFFFFF" strokeOpacity="0.62" strokeWidth="2" />
              <path d="M240 90V172" stroke="#667D90" strokeOpacity="0.36" strokeWidth="1.5" />
            </>
          )}
        </g>
        <rect x="158" y="90" width="164" height="82" rx="14" fill="none" stroke="#D5E8F6" strokeWidth="3.5" />
        <path d="M154 160L160 164M318 96L322 100" stroke="#EAF5FD" strokeWidth="2.5" strokeLinecap="round" />
        {!compact && (
          <>
            <g fontSize="10.5" fill={C.ink} fontWeight="500">
              <text x="64" y="42">PE 外层</text>
              <text x="240" y="38" textAnchor="middle">{wire ? "银色钢丝网" : "冲孔钢带"}</text>
              <text x="414" y="42" textAnchor="end">PE 内层</text>
            </g>
            <g fill="none" stroke="#8BA5BA" strokeWidth="1.1">
              <path d="M111 49L151 78" />
              <path d="M240 46V90" />
              <path d="M366 49L333 79" />
            </g>
            <g fill="#1E6FA8">
              <circle cx="152" cy="79" r="2.5" />
              <circle cx="240" cy="90" r="2.5" />
              <circle cx="332" cy="80" r="2.5" />
            </g>
            {heading(wire ? "钢丝网骨架增强 · 内外 PE 包覆" : "冲孔钢带骨架 · 钢塑复合结构")}
          </>
        )}
      </Frame>
    );
  }

  if (slug === "hdpe-double-wall-corrugated" || slug === "pp-hm-corrugated") {
    const hdpe = slug === "hdpe-double-wall-corrugated";
    const ring = corrugatedRing(240, 126, 87, 8, 24);
    const outerA = hdpe ? "#57ABEB" : "#58C89E";
    const outerB = hdpe ? "#1D65AB" : "#248C70";
    const outerC = hdpe ? "#0B3557" : "#155E4E";
    const inner = hdpe ? "#F2B84B" : "#B9E8D2";
    const innerEdge = hdpe ? "#D89722" : "#47A986";
    const bore = hdpe ? "#F8FBFD" : "#F7FCFA";
    const leader = hdpe ? "#2B78B7" : "#278E70";
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-wave`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={outerA} />
            <stop offset="55%" stopColor={outerB} />
            <stop offset="100%" stopColor={outerC} />
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="221" rx="103" ry="10" fill={C.deep} opacity="0.08" />
        {/* 外层：波纹环 */}
        <path d={ring} fill="none" stroke={`url(#${id}-wave)`} strokeWidth="11" strokeLinejoin="round" />
        {/* 内层：独立的光滑承压/导流层 */}
        <circle cx="240" cy="126" r="63" fill="none" stroke={inner} strokeWidth="20" />
        <circle cx="240" cy="126" r="73" fill="none" stroke={innerEdge} strokeWidth="1" opacity="0.55" />
        <circle cx="240" cy="126" r="53.5" fill="none" stroke={innerEdge} strokeWidth="1" opacity="0.55" />
        <circle cx="240" cy="126" r="52" fill={bore} />
        {!compact && (
          <>
            <g fontSize="10.5" fill={C.ink} fontWeight="500">
              <text x="24" y="119">波纹外壁</text>
              <text x="456" y="119" textAnchor="end">光滑内壁</text>
            </g>
            <g fill="none" stroke="#8BA5BA" strokeWidth="1.1">
              <path d="M90 114H146" />
              <path d="M335 114H392" />
            </g>
            <circle cx="150" cy="114" r="2.5" fill={leader} />
            <circle cx="331" cy="114" r="2.5" fill={leader} />
            <g fontSize="10.5" fill={leader} fontWeight="600">
              <text x="240" y="247" textAnchor="middle">
                {hdpe ? "外壁波纹增强 · 内壁光滑导流" : "高模量 PP-HM · 外波内滑双壁结构"}
              </text>
            </g>
          </>
        )}
      </Frame>
    );
  }

  if (slug === "hdpe-wound-structure-b") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4E9CDD" />
            <stop offset="52%" stopColor="#1E5FB8" />
            <stop offset="100%" stopColor="#0B3557" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={225} rx={105} />
        <circle cx="240" cy="126" r="98" fill={`url(#${id}-body)`} stroke="#0B3557" strokeWidth="1.8" />
        <circle cx="240" cy="126" r="100" fill="none" stroke="#C8E2F5" strokeWidth="1" opacity="0.6" />
        <circle cx="240" cy="126" r="62" fill="#F3FAFF" stroke="#C6DEED" strokeWidth="2" />
        <circle cx="240" cy="126" r="55" fill="none" stroke="#D7EAF6" strokeWidth="1" />
        {Array.from({ length: 20 }, (_, i) => (
          <rect
            key={i}
            x="232"
            y="38"
            width="16"
            height="21"
            rx="5"
            fill="#D8ECFA"
            stroke="#8FC5E8"
            strokeWidth="0.9"
            transform={`rotate(${i * 18} 240 126)`}
          />
        ))}
        {!compact && (
          <g fontSize="10.5" fill="#2C6CA3" fontWeight="600">
            <text x="240" y="247" textAnchor="middle">缠绕成型 · 中空结构壁增强</text>
          </g>
        )}
      </Frame>
    );
  }

  if (slug === "hdpe-manhole-shaft") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4D9ADA" />
            <stop offset="50%" stopColor="#1B5EA9" />
            <stop offset="100%" stopColor="#0A3256" />
          </linearGradient>
        </defs>
        <ellipse cx="240" cy="235" rx="98" ry="9" fill={C.deep} opacity="0.08" />
        {/* 竖向井筒切面 */}
        <rect x="154" y="34" width="172" height="198" rx="49" fill={`url(#${id}-body)`} stroke="#0B3557" strokeWidth="1.8" />
        <path d="M172 60V205" fill="none" stroke="#FFFFFF" strokeOpacity="0.17" strokeWidth="3" strokeLinecap="round" />
        <rect x="190" y="48" width="100" height="184" rx="36" fill="#EDF7FD" stroke="#B6D8ED" strokeWidth="2" />
        {/* 两侧中空腔体 */}
        {[70, 97, 124, 151, 178].map((y) => (
          <g key={y}>
            <rect x="165" y={y} width="14" height="19" rx="6" fill="#D4ECFA" stroke="#8FC5E8" strokeWidth="0.9" />
            <rect x="301" y={y} width="14" height="19" rx="6" fill="#D4ECFA" stroke="#8FC5E8" strokeWidth="0.9" />
          </g>
        ))}
        {!compact && (
          <>
            <g fontSize="10.5" fill={C.ink} fontWeight="500">
              <text x="28" y="113">中空壁结构</text>
              <text x="452" y="113" textAnchor="end">光滑内壁</text>
            </g>
            <g fill="none" stroke="#8BA5BA" strokeWidth="1.1">
              <path d="M97 109H163" />
              <path d="M315 109H383" />
            </g>
            <circle cx="165" cy="109" r="2.5" fill="#1E6FA8" />
            <circle cx="290" cy="109" r="2.5" fill="#1E6FA8" />
            <g fontSize="10.5" fill="#1E6FA8" fontWeight="600">
              <text x="240" y="250" textAnchor="middle">中空缠绕井筒 · 抗外压不易变形</text>
            </g>
          </>
        )}
      </Frame>
    );
  }

  if (slug === "plastic-inspection-well") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} gradientUnits="userSpaceOnUse" x1="110" y1="40" x2="370" y2="225">
            <stop offset="0%" stopColor="#5D9CCC" />
            <stop offset="48%" stopColor="#286A9F" />
            <stop offset="100%" stopColor="#103C60" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={231} rx={157} />
        {/* 井筒、底座与水平支管整体轮廓 */}
        <g fill={`url(#${id}-body)`}>
          <rect x="70" y="149" width="340" height="80" rx="40" />
          <rect x="201" y="43" width="78" height="152" rx="32" />
          <ellipse cx="240" cy="179" rx="86" ry="55" />
        </g>
        <path d="M66 165V207M414 165V207" fill="none" stroke="#8FC8EF" strokeWidth="3.5" opacity="0.55" />
        {/* 内部流道 */}
        <rect x="106" y="171" width="268" height="29" rx="14.5" fill="#E9F4FB" stroke="#ACD2E9" strokeWidth="1.5" />
        <rect x="224" y="56" width="32" height="141" rx="16" fill="#EEF7FD" stroke="#ACD2E9" strokeWidth="1.5" />
        <ellipse cx="240" cy="180" rx="58" ry="35" fill="#EEF7FD" stroke="#ACD2E9" strokeWidth="1.5" />
        {/* 加强筋 */}
        <g fill="none" stroke="#9FD3F3" strokeWidth="2.2" strokeLinecap="round" opacity="0.55">
          <path d="M181 154c-12 13-12 36 0 51" />
          <path d="M299 154c12 13 12 36 0 51" />
          <path d="M204 55c-3 23-3 61 0 85M276 55c3 23 3 61 0 85" />
        </g>
        {!compact && heading("整体注塑井座 · 井筒与支管承插连接")}
      </Frame>
    );
  }

  if (slug === "well-fittings") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#7AB2E2" />
            <stop offset="46%" stopColor="#477DAA" />
            <stop offset="100%" stopColor="#1C466F" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={210} rx={156} />
        {/* 变径接头：左大右小的阶梯流道 */}
        <path
          d="M112 58H198C212 58 222 68 230 80L380 104Q398 108 398 128Q398 148 380 152L230 176C222 188 212 198 198 198H112Q80 198 80 166V90Q80 58 112 58Z"
          fill={`url(#${id}-body)`}
          stroke="#173F63"
          strokeWidth="1.6"
        />
        <path
          d="M132 86H197C207 86 214 93 222 103L381 121Q389 122 389 128Q389 134 381 135L222 153C214 163 207 170 197 170H132Q114 170 114 152V104Q114 86 132 86Z"
          fill="#EEF7FD"
          stroke="#B5D8EE"
          strokeWidth="1.4"
        />
        <path d="M123 73H197C211 73 220 80 228 88" fill="none" stroke="#FFFFFF" strokeOpacity="0.3" strokeWidth="3" strokeLinecap="round" />
        {/* 胶圈密封位置 */}
        <ellipse cx="242" cy="128" rx="8" ry="52" fill="none" stroke="#D9772E" strokeWidth="4.5" opacity="0.92" />
        <ellipse cx="242" cy="128" rx="4" ry="45" fill="none" stroke="#FFD29F" strokeWidth="1.2" opacity="0.8" />
        <path d="M374 108V148" fill="none" stroke="#A6D3EF" strokeWidth="3" strokeLinecap="round" opacity="0.75" />
        {!compact && heading("变径接头 · 汇合盘 · 密封圈配套")}
      </Frame>
    );
  }

  if (slug === "composite-cover") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <radialGradient id={`${id}-rim`} cx="35%" cy="28%" r="85%">
            <stop offset="0%" stopColor="#86A5BD" />
            <stop offset="58%" stopColor="#42647F" />
            <stop offset="100%" stopColor="#1C3B55" />
          </radialGradient>
          <radialGradient id={`${id}-lid`} cx="38%" cy="30%" r="85%">
            <stop offset="0%" stopColor="#6589A5" />
            <stop offset="56%" stopColor="#345873" />
            <stop offset="100%" stopColor="#173750" />
          </radialGradient>
          <pattern id={`${id}-tread`} width="18" height="18" patternUnits="userSpaceOnUse" patternTransform="rotate(38)">
            <path d="M0 0H18M0 0V18" fill="none" stroke="#BED3E4" strokeWidth="1.3" opacity="0.52" />
          </pattern>
          <clipPath id={`${id}-inside`}>
            <circle cx="240" cy="126" r="68" />
          </clipPath>
        </defs>
        <SoftShadow cx={240} cy={226} rx={105} />
        <circle cx="240" cy="126" r="94" fill={`url(#${id}-rim)`} stroke="#173750" strokeWidth="1.8" />
        <circle cx="240" cy="126" r="85" fill="none" stroke="#B4CADC" strokeWidth="1.5" opacity="0.55" />
        <circle cx="240" cy="126" r="78" fill={`url(#${id}-lid)`} stroke="#123149" strokeWidth="2" />
        <g clipPath={`url(#${id}-inside)`}>
          <rect x="172" y="58" width="136" height="136" fill={`url(#${id}-tread)`} />
        </g>
        <g fill="none" stroke="#C7DBE9" opacity="0.5">
          <circle cx="240" cy="126" r="68" strokeWidth="1.8" />
          <circle cx="240" cy="126" r="46" strokeWidth="1.5" />
          <circle cx="240" cy="126" r="25" strokeWidth="1.5" />
        </g>
        {/* 中部防滑握纹 */}
        <g fill="none" stroke="#D2E3EF" strokeWidth="2.6" strokeLinecap="round" opacity="0.8">
          <path d="M229 124c4-4 7-4 11 0s7 4 11 0" />
          <path d="M229 131c4-4 7-4 11 0s7 4 11 0" />
          <path d="M232 138c3-3 5-3 8 0s5 3 8 0" />
        </g>
        {/* 起盖孔 */}
        <g fill="#0B2236" opacity="0.82">
          <rect x="159" y="75" width="22" height="7" rx="3.5" transform="rotate(-31 170 78.5)" />
          <rect x="299" y="75" width="22" height="7" rx="3.5" transform="rotate(31 310 78.5)" />
        </g>
        {[45, 90, 135, 180, 225, 270, 315].map((deg) => (
          <circle
            key={deg}
            cx="240"
            cy="126"
            r="89"
            fill="none"
            stroke="#C2D7E7"
            strokeWidth="3"
            strokeDasharray="1.5 10"
            opacity="0.72"
            transform={`rotate(${deg} 240 126)`}
          />
        ))}
        {!compact && heading("SMC 模压成型 · 防盗耐腐蚀")}
      </Frame>
    );
  }

  if (slug === "water-meter-box") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-box`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#58A6E0" />
            <stop offset="50%" stopColor="#236BB4" />
            <stop offset="100%" stopColor="#0A3256" />
          </linearGradient>
          <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0D3557" />
            <stop offset="100%" stopColor="#174B76" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={218} rx={146} />
        <rect x="138" y="41" width="30" height="16" rx="4" fill="#1D5FA8" />
        <rect x="312" y="41" width="30" height="16" rx="4" fill="#1D5FA8" />
        <rect x="103" y="50" width="274" height="158" rx="22" fill={`url(#${id}-box)`} stroke="#0B3154" strokeWidth="1.8" />
        <path d="M120 59H360" fill="none" stroke="#FFFFFF" strokeOpacity="0.23" strokeWidth="3" strokeLinecap="round" />
        <rect x="121" y="68" width="238" height="116" rx="15" fill={`url(#${id}-glass)`} stroke="#7BC1EF" strokeWidth="2" opacity="0.97" />
        {/* 多路水表表盘 */}
        {[169, 240, 311].map((cx, i) => (
          <g key={cx}>
            <circle cx={cx} cy="124" r="29" fill="#F7FCFF" stroke="#B2D9F2" strokeWidth="2.5" />
            <circle cx={cx} cy="124" r="23" fill="none" stroke="#D3E8F6" strokeWidth="1.2" />
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <line
                key={deg}
                x1={cx}
                y1="103"
                x2={cx}
                y2="107"
                stroke="#81AECA"
                strokeWidth="1.3"
                transform={`rotate(${deg} ${cx} 124)`}
              />
            ))}
            <line
              x1={cx}
              y1="124"
              x2={cx + [9, -6, 8][i]}
              y2={[114, 115, 113][i]}
              stroke={i === 1 ? C.copper : C.blue}
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx={cx} cy="124" r="3.3" fill={i === 1 ? C.copper : C.blue} />
          </g>
        ))}
        <rect x="219" y="191" width="42" height="10" rx="5" fill="#9DD3F5" opacity="0.9" />
        <circle cx="240" cy="196" r="3.5" fill="#F2B84B" />
        {!compact && heading("HDPE 整体注塑 · 多路水表集中安装")}
      </Frame>
    );
  }

  if (slug === "seven-hole-pipe") {
    const centers = [
      [240, 126],
      [240, 72],
      [286.76, 99],
      [286.76, 153],
      [240, 180],
      [193.24, 153],
      [193.24, 99],
    ];
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-body`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#55A8E5" />
            <stop offset="55%" stopColor="#1E65B3" />
            <stop offset="100%" stopColor="#0B3557" />
          </linearGradient>
        </defs>
        <SoftShadow cx={240} cy={224} rx={103} />
        <circle cx="240" cy="126" r="96" fill={`url(#${id}-body)`} stroke="#0B3557" strokeWidth="1.8" />
        <circle cx="240" cy="126" r="98.5" fill="none" stroke="#C5E1F4" strokeWidth="1" opacity="0.58" />
        {centers.map(([cx, cy]) => (
          <g key={`${cx}-${cy}`}>
            <circle cx={cx} cy={cy} r="24.5" fill="#F8FCFF" stroke="#B5D8EE" strokeWidth="2" />
            <circle cx={cx} cy={cy} r="17" fill="#DDEEF9" stroke="#C4E0F1" strokeWidth="1" />
          </g>
        ))}
        {!compact && (
          <>
            <g fontSize="10.5" fill={C.ink} fontWeight="500">
              <text x="26" y="119">7 孔一体</text>
              <text x="454" y="119" textAnchor="end">独立穿缆</text>
            </g>
            <g fill="none" stroke="#8BA5BA" strokeWidth="1.1">
              <path d="M87 114H142" />
              <path d="M338 114H393" />
            </g>
            <g fontSize="10.5" fill="#2C6CA3" fontWeight="600">
              <text x="240" y="247" textAnchor="middle">一次挤出成型 · 子管互不干扰</text>
            </g>
          </>
        )}
      </Frame>
    );
  }

  if (slug === "carbon-corrugated-duct") {
    return (
      <Frame id={id} slug={slug} compact={compact} className={className}>
        <defs>
          <linearGradient id={`${id}-sheen`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#7DA9C4" />
            <stop offset="50%" stopColor="#456A82" />
            <stop offset="100%" stopColor="#7DA9C4" />
          </linearGradient>
        </defs>
        <ellipse cx="242" cy="222" rx="142" ry="10" fill={C.deep} opacity="0.07" />
        {/* 柔性单壁波纹管 */}
        <path d="M82 187C150 57 238 237 398 83" fill="none" stroke="#0A2639" strokeWidth="48" strokeLinecap="round" />
        <path
          d="M82 187C150 57 238 237 398 83"
          fill="none"
          stroke="#35637D"
          strokeWidth="40"
          strokeDasharray="4 8"
        />
        <path
          d="M82 187C150 57 238 237 398 83"
          fill="none"
          stroke="#8FC7E2"
          strokeWidth="13"
          strokeDasharray="4 8"
          opacity="0.3"
        />
        <g transform="translate(411 59)">
          <circle r="29" fill="#F3FAFD" stroke="#B8D7E8" strokeWidth="2" />
          <path d="M0 5L-15-3V-16L0-7L15-16V-3Z" fill="#D7E5EE" stroke="#476A82" strokeWidth="1.4" />
          <path d="M0 5V19M15-16V3L0 12L-15-3" fill="none" stroke="#476A82" strokeWidth="1.4" />
        </g>
        {!compact && heading("柔性单壁波纹 · 可弯曲穿线敷设")}
      </Frame>
    );
  }

  // 兜底：未知型号仍使用克制的基础环形示意图
  return (
    <Frame id={id} slug={slug} compact={compact} className={className}>
      <circle cx="240" cy="126" r="82" fill="none" stroke={C.navy} strokeWidth="22" />
      <circle cx="240" cy="126" r="68" fill="#EEF6FC" />
      <circle cx="240" cy="126" r="10" fill={C.navy} opacity="0.08" />
    </Frame>
  );
}
