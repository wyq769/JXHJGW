const X0 = 250;
const X1 = 690;
const W = 440;
const Y0 = 54;
const Y1 = 100;
const Y2 = 146;
const Y3 = 192;
const BUMP = 22;

function corrugatedTop() {
  let d = `M ${X0} ${Y1} L ${X0} ${Y0}`;
  let x = X0;
  while (x < X1 - 0.5) {
    const step = Math.min(BUMP, X1 - x);
    d += ` a ${step / 2} ${step / 2} 0 0 0 ${step} 0`;
    x += step;
  }
  d += ` L ${X1} ${Y1} Z`;
  return d;
}

export default function WallSection() {
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_320px] lg:items-center lg:gap-12">
      <svg viewBox="0 0 720 246" className="w-full" role="img" aria-label="HDPE 双壁波纹管管壁结构：外层波纹壁、中空结构层、内层光滑壁">
        <defs>
          <pattern id="hollow" width="10" height="10" patternTransform="rotate(45)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="10" stroke="#9FB6C9" strokeWidth="1" />
          </pattern>
          <linearGradient id="peFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1E6FA8" stopOpacity="0.42" />
            <stop offset="100%" stopColor="#12507F" stopOpacity="0.24" />
          </linearGradient>
        </defs>

        <g className="wall-layer">
          <path d={corrugatedTop()} fill="url(#peFill)" stroke="#12507F" strokeWidth="1.2" />
          <rect className="wall-hit" x={X0} y={Y0 - 12} width={W} height={Y1 - Y0 + 12} fill="#12507F" opacity="0" />
        </g>
        <g className="wall-layer">
          <rect x={X0} y={Y1} width={W} height={Y2 - Y1} fill="url(#hollow)" stroke="#7FA6C4" strokeWidth="1" />
          <rect className="wall-hit" x={X0} y={Y1} width={W} height={Y2 - Y1} fill="#12507F" opacity="0" />
        </g>
        <g className="wall-layer">
          <rect x={X0} y={Y2} width={W} height={Y3 - Y2} fill="url(#peFill)" stroke="#12507F" strokeWidth="1.2" />
          <rect className="wall-hit" x={X0} y={Y2} width={W} height={Y3 - Y2} fill="#12507F" opacity="0" />
        </g>

        <g stroke="#8A939C" strokeWidth="0.9" strokeDasharray="3 3">
          <line x1="238" y1={Y0 + 14} x2={X0} y2={Y0 + 14} />
          <line x1="238" y1={(Y1 + Y2) / 2} x2={X0} y2={(Y1 + Y2) / 2} />
          <line x1="238" y1={(Y2 + Y3) / 2} x2={X0} y2={(Y2 + Y3) / 2} />
        </g>
        <g textAnchor="end" fill="#0B3557">
          <text x="228" y={Y0 + 10} fontSize="12.5" fontWeight="600">外层波纹壁</text>
          <text x="228" y={Y0 + 26} fontSize="10.5" fill="#5B6672">HDPE 波纹，提高环刚度</text>
          <text x="228" y={(Y1 + Y2) / 2 - 2} fontSize="12.5" fontWeight="600">中空结构层</text>
          <text x="228" y={(Y1 + Y2) / 2 + 14} fontSize="10.5" fill="#5B6672">空腔减重、省料</text>
          <text x="228" y={(Y2 + Y3) / 2 - 2} fontSize="12.5" fontWeight="600">内层光滑壁</text>
          <text x="228" y={(Y2 + Y3) / 2 + 14} fontSize="10.5" fill="#5B6672">输水阻力小、不结垢</text>
        </g>
      </svg>

      <div className="space-y-3">
        {[
          ["环刚度 SN4 / SN6 / SN8", "按 GB/T 19472.1 分级，埋深越大选越高等级"],
          ["抗外压不变形", "波纹与中空结构把外压分散到整圈，回填后不塌陷"],
          ["同口径更轻", "同等环刚度下比实壁管轻 40%–60%，吊装与回填更省工"],
        ].map(([t, d]) => (
          <div key={t} className="border-l-2 border-brand/30 pl-3">
            <p className="text-[13.5px] font-semibold text-ink">{t}</p>
            <p className="mt-1 text-[12px] leading-[1.8] text-ink-2">{d}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
