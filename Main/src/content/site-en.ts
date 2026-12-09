export const navEn: { label: string; href: string; children?: { label: string; href: string }[] }[] = [
  { label: "Home", href: "/en/" },
  { label: "Products", href: "/en/products/" },
  { label: "Solutions", href: "/en/solutions/" },
  { label: "Projects", href: "/en/cases/" },
  { label: "Quality", href: "/en/quality/" },
  { label: "About", href: "/en/about/" },
  { label: "Contact", href: "/en/contact/" },
];

export const ui = {
  zh: {
    address: "地址",
    hours: "工作时间",
    hotline: "销售热线",
    inquiry: "在线询价",
    quote: "获取报价",
    more: "了解详情",
    products: "产品中心",
    cases: "工程案例",
    contact: "联系我们",
    backHome: "返回首页",
  },
  en: {
    address: "Address",
    hours: "Hours",
    hotline: "Sales hotline",
    inquiry: "Inquiry",
    quote: "Request a quote",
    more: "Learn more",
    products: "Products",
    cases: "Projects",
    contact: "Contact",
    backHome: "Back to home",
  },
} as const;

export const siteEn = {
  brand: "HUIJIE TUBE INDUSTRY",
  legalName: "Jiangxi Huijie Pipe Industry Technology Co., Ltd.",
  address: "North Side of Junshan Rongqi Avenue, Yunshan Economic Development Zone, Yongxiu County, Jiujiang, Jiangxi, China",
  hours: "Mon–Sat 08:00–18:00 (GMT+8)",
  founded: "2023",
  capital: "CNY 28 million",
  registration: "91360425MAC95K05X0",
};

export const seriesEn: { slug: string; name: string; en: string; desc: string; range: string; count: number }[] = [
  { slug: "water-supply", name: "给水系列", en: "Water Supply", desc: "PE100 / PE water pipes, fittings and fusion joints for municipal and building water supply.", range: "DN20–1600", count: 5 },
  { slug: "drainage", name: "排水排污系列", en: "Drainage & Sewer", desc: "HDPE double-wall corrugated, wound-structure and shaft pipes for storm and sewage networks.", range: "DN110–3000", count: 4 },
  { slug: "inspection", name: "检查井与配套", en: "Inspection & Accessories", desc: "Pre-fabricated plastic inspection chambers, shafts, covers and water meter boxes.", range: "DN110–1800", count: 4 },
  { slug: "power-telecom", name: "电力通讯系列", en: "Power & Telecom Duct", desc: "MPP cable conduits, PVC-U telecom ducts and multi-hole pipes for duct banks.", range: "Φ50–200", count: 4 },
  { slug: "gas", name: "燃气系列", en: "Gas Distribution", desc: "PE100/PE80 gas pipes to GB 15558.1 for town gas distribution networks.", range: "DN20–630", count: 1 },
];

export const projectsEn = [
  { slug: "sihe-village-water", title: "Village Pumping Station & Water Pipeline", place: "Yongxiu, Jiujiang, Jiangxi", year: "2025.07", scope: "PE100 water pipe DN160–DN315 (0.8 MPa), 3,422 m" },
  { slug: "yongguang-village-water", title: "Village Water Supply Pipeline", place: "Yongxiu, Jiujiang, Jiangxi", year: "2025.08", scope: "PE100 water pipe DN160–DN315 (0.8 MPa), 2,790 m" },
  { slug: "zhanang-water-project", title: "Zhanang County Township Water Supply", place: "Shannan, Tibet", year: "2026.04", scope: "PE water pipe DN250–DN400 (1.6 MPa), 2,970 m" },
  { slug: "quzhuomu-water-project", title: "Quzhuomu Township Standardized Water Supply", place: "Cuona, Shannan, Tibet", year: "2026.04", scope: "PE100 water pipe DN315 / DN250 (1.6 MPa), 3,876 m" },
  { slug: "hukou-sewage-epc", title: "Hukou County Sewage Network EPC", place: "Hukou, Jiujiang, Jiangxi", year: "2026", scope: "MPP cable conduit 15,872 m + reinforced winding pipe 4,000 m" },
  { slug: "cuona-mama-tube-supply", title: "Cuona Mama Township Pipe Supply", place: "Cuona, Shannan, Tibet", year: "2026", scope: "BWFRP power / telecom protection casing Φ100–Φ200, 93,442 m" },
];

export const productEn: Record<string, { name: string; summary: string }> = {
  "pe-water-pipe": { name: "PE100 Water Supply Pipe", summary: "PE100 polyethylene pressure pipe for municipal and building potable water supply; butt-fusion, electrofusion or flanged joints." },
  "pe-water-fitting": { name: "PE Water Pipe Fittings", summary: "Fusion fittings matched to PE pipe — elbows, tees, reducers and flanges for a homogeneous joint." },
  "electrofusion-fitting": { name: "Electrofusion Fittings", summary: "Built-in heating coil fittings for confined trenches and tie-ins to existing mains." },
  "steel-wire-pe-pipe": { name: "Steel-Wire Reinforced PE Pipe", summary: "High-strength steel wire skeleton with inner and outer PE layers; high pressure rating and long-distance transmission." },
  "steel-band-pe-pipe": { name: "Perforated Steel-Band PE Pipe", summary: "Continuous perforated steel band reinforced PE composite for high pressure and large diameter." },
  "hdpe-double-wall-corrugated": { name: "HDPE Double-Wall Corrugated Pipe", summary: "Corrugated outside, smooth inside; high ring stiffness at low weight for storm and sewage networks." },
  "pp-hm-corrugated": { name: "PP-HM Double-Wall Corrugated Pipe", summary: "PP-HM structured-wall pipe with higher stiffness and heat resistance than PE for heavy-duty drainage." },
  "hdpe-wound-structure-b": { name: "HDPE Wound-Structure Pipe (Type B)", summary: "Spiral-wound structured-wall pipe, available up to DN3000 for large municipal trunk sewers." },
  "hdpe-manhole-shaft": { name: "HDPE Hollow-Wound Shaft Pipe", summary: "Hollow-wound shaft pipe for inspection chambers, matched with chambers and covers." },
  "plastic-inspection-well": { name: "Plastic Inspection Chamber", summary: "Pre-fabricated chamber with on-site branch drilling; replaces brick chambers, faster and leak-tight." },
  "well-fittings": { name: "Chamber Accessories", summary: "Reducers, adaptors, sealing rings and connectors for branches, junctions and transitions." },
  "composite-cover": { name: "SMC Composite Manhole Cover", summary: "Anti-theft, corrosion-resistant SMC cover and frame in round or square versions." },
  "water-meter-box": { name: "Integrated Water Meter Box", summary: "HDPE meter box and lid for community and village metering, rain-proof and tamper-resistant." },
  "mpp-power-pipe": { name: "MPP Cable Conduit", summary: "Modified PP conduit, heat resistant and creep resistant, for cable duct banks and road crossings." },
  "cpvc-power-pipe": { name: "CPVC Cable Conduit", summary: "CPVC conduit with high temperature resistance for substation and industrial cable routes." },
  "seven-hole-pipe": { name: "HDPE Seven-Hole Duct", summary: "Multi-hole duct for telecom and power cables in one trench, saving excavation." },
  "carbon-corrugated-duct": { name: "Corrugated Cable Duct", summary: "Flexible corrugated duct for indoor wiring and short crossings." },
  "pe-gas-pipe": { name: "PE100 Gas Pipe", summary: "PE80/PE100 pipe to GB 15558.1 for town gas distribution and service lines." },
};
