export type Category = {
  slug: string;
  name: string;
  en: string;
  desc: string;
  useCases: string[];
};

export type SpecTable = {
  columns: string[];
  rows: (string | number)[][];
  note?: string;
};

export type Product = {
  slug: string;
  name: string;
  category: string;
  material: string;
  standard: string;
  dnRange: [number, number];
  dnLabel?: string;
  pressure?: string[];
  stiffness?: string[];
  connection: string[];
  length: string;
  colorDesc: string;
  summary: string;
  features: string[];
  applications: string[];
  spec: SpecTable;
  section?: { dn: number; en: number; sdr: string; pn: string };
  verified: boolean;
};

export const categories: Category[] = [
  {
    slug: "water-supply",
    name: "给水系列",
    en: "WATER SUPPLY",
    desc: "饮用水、市政给水与建筑给水用管材管件，卫生性能与承压能力并重。",
    useCases: ["市政给水", "建筑给水", "农村饮水", "工业输水"],
  },
  {
    slug: "drainage",
    name: "排水排污系列",
    en: "DRAINAGE & SEWER",
    desc: "建筑排水、市政排污、雨污分流与埋地排水，环刚度与接口密封决定使用寿命。",
    useCases: ["市政排水", "雨污分流", "建筑排水", "埋地排污"],
  },
  {
    slug: "inspection",
    name: "检查井与配套",
    en: "INSPECTION & ACCESSORIES",
    desc: "塑料检查井、井筒、井盖井座与集成式水表箱，与管道同寿命、可现场开孔接管。",
    useCases: ["市政排水", "小区配套", "雨污分流", "水表入户"],
  },
  {
    slug: "power-telecom",
    name: "电力通讯系列",
    en: "POWER & TELECOM",
    desc: "电缆护套管、通信管道与多孔梅花管，服务城市电网入地、通信管道与园区管廊。",
    useCases: ["城市电网入地", "变电站出线", "通信管道", "园区管廊"],
  },
  {
    slug: "gas",
    name: "燃气系列",
    en: "GAS",
    desc: "城镇燃气中低压输配用 PE 管材，执行 GB 15558.1，接口以电熔、热熔为主。",
    useCases: ["城镇燃气", "庭院入户", "中压输配", "工业供气"],
  },
];

const SDR_PN: Record<string, number> = {
  "PN0.6": 26,
  "PN0.8": 21,
  "PN1.0": 17,
  "PN1.25": 13.6,
  "PN1.6": 11,
};
function meterWeight(dn: number, en: number, density: number) {
  const di = dn - 2 * en;
  const area = (Math.PI / 4) * (dn * dn - di * di);
  return (area * density) / 1000;
}

/** 压力管规格矩阵：公称外径 × 压力等级 → 壁厚、SDR、理论米重（不含价格） */
function matrix(dns: number[], pns: string[], density: number): SpecTable {
  const rows: (string | number)[][] = [];
  for (const dn of dns) {
    for (const pn of pns) {
      const sdr = SDR_PN[pn];
      const en = Math.round((dn / sdr) * 10) / 10;
      rows.push([dn, en.toFixed(1), `SDR${sdr}`, pn, meterWeight(dn, en, density).toFixed(2)]);
    }
  }
  return {
    columns: ["公称外径 DN", "壁厚 en mm", "尺寸比", "压力等级", "理论米重 kg/m"],
    rows,
    note: "壁厚按尺寸比计算，理论米重按密度估算，仅供选型参考；实际以出厂检验报告为准。",
  };
}

/** 燃气管规格矩阵：公称外径 × SDR → 公称壁厚 */
function gasMatrix(dns: number[], sdrs: number[]): SpecTable {
  const rows: (string | number)[][] = [];
  for (const dn of dns) {
    for (const sdr of sdrs) {
      const en = Math.round((dn / sdr) * 10) / 10;
      rows.push([dn, `SDR${sdr}`, en.toFixed(1)]);
    }
  }
  return {
    columns: ["公称外径 DN", "尺寸比 SDR", "公称壁厚 mm"],
    rows,
    note: "执行 GB 15558.1-2015，壁厚按尺寸比计算；不同 SDR 对应不同的最大工作压力，选型请与我们确认。",
  };
}

const PE_DNS = [
  20, 25, 32, 40, 50, 63, 75, 90, 110, 125, 140, 160, 180, 200, 225, 250, 280,
  315, 355, 400, 450, 500, 560, 630, 710, 800, 900, 1000, 1200, 1400, 1600,
];

const GAS_DNS = [
  20, 25, 32, 40, 50, 63, 75, 90, 110, 125, 140, 160, 180, 200, 225, 250, 280,
  315, 355, 400, 450, 500, 560, 630,
];

export const products: Product[] = [
  {
    slug: "pe-water-pipe",
    name: "PE100 给水管材",
    category: "water-supply",
    material: "PE100",
    standard: "GB/T 13663.2-2018",
    dnRange: [20, 1600],
    pressure: ["PN0.6", "PN0.8", "PN1.0", "PN1.25", "PN1.6"],
    connection: ["热熔对接", "电熔连接", "法兰连接"],
    length: "直管 6m / 9m / 12m，盘管 100m / 200m",
    colorDesc: "黑色管材 + 蓝色色条（饮用水）",
    summary:
      "以 PE100 级聚乙烯为原料，韧性好、耐腐蚀、内壁光滑不结垢，是市政给水与农村饮水工程的主力管材。",
    features: [
      "卫生性能符合生活饮用水输配水设备要求",
      "断裂伸长率≥350%，抗地基不均匀沉降",
      "内壁粗糙度低，同等口径输水能力优于钢管",
      "热熔接口与管材本体等强度，接口不渗漏",
    ],
    applications: ["市政给水管网", "农村饮水安全工程", "建筑给水立管", "工业输水"],
    spec: matrix(PE_DNS, ["PN0.6", "PN0.8", "PN1.0", "PN1.25", "PN1.6"], 0.955),
    section: { dn: 200, en: 11.8, sdr: "SDR17", pn: "PN1.0" },
    verified: false,
  },
  {
    slug: "pe-water-fitting",
    name: "PE 给水管件",
    category: "water-supply",
    material: "PE100",
    standard: "GB/T 13663.3-2018",
    dnRange: [20, 315],
    connection: ["热熔承插", "电熔连接"],
    length: "按件供货",
    colorDesc: "黑色 / 蓝色",
    summary:
      "与 PE 管材同材质配套的承插管件，热熔承插后形成一体化同质接口，不缩径、不结垢。",
    features: [
      "与管材同材质，热熔后接口强度不低于本体",
      "内壁光滑，局部阻力小",
      "规格覆盖 DN20–DN315 常用口径",
      "可按工程清单配套供货，减少现场缺件",
    ],
    applications: ["建筑给水", "农村饮水", "小区管网", "工业管道"],
    spec: {
      columns: ["管件类型", "规格范围", "连接方式"],
      rows: [
        ["等径直通", "DN20–DN315", "热熔承插"],
        ["异径直通", "DN25×20–DN315×250", "热熔承插"],
        ["等径三通", "DN20–DN315", "热熔承插"],
        ["异径三通", "DN25×20–DN315×250", "热熔承插"],
        ["90° 弯头", "DN20–DN315", "热熔承插"],
        ["45° 弯头", "DN20–DN315", "热熔承插"],
        ["法兰头 / 法兰根", "DN32–DN315", "热熔 + 法兰"],
        ["内丝 / 外丝接头", "DN20–DN63", "螺纹 + 热熔"],
      ],
      note: "以上为常规常备规格，特殊口径与非标管件可按图纸定制。",
    },
    verified: false,
  },
  {
    slug: "electrofusion-fitting",
    name: "电熔管件",
    category: "water-supply",
    material: "PE100",
    standard: "GB/T 13663.3-2018",
    dnRange: [32, 630],
    connection: ["电熔焊接"],
    length: "按件供货",
    colorDesc: "黑色 / 蓝色",
    summary:
      "内置电热丝的 PE 管件，通电熔接即可成型，适合空间受限、抢修与大口径连接。",
    features: [
      "焊接参数随管件条码调用，避免人为设定误差",
      "单面操作，沟槽内不需旋转管材",
      "接口强度高，可用于不停水抢修与转换连接",
      "与 PE 管材、钢塑转换件配套使用",
    ],
    applications: ["市政给水", "燃气输配", "抢修接驳", "非开挖修复"],
    spec: {
      columns: ["管件类型", "规格范围"],
      rows: [
        ["电熔直接", "DN32–DN630"],
        ["电熔异径直接", "DN40×32–DN315×250"],
        ["电熔 90° 弯头", "DN32–DN315"],
        ["电熔 45° 弯头", "DN32–DN315"],
        ["电熔等径三通", "DN32–DN315"],
        ["电熔异径三通", "DN40×32–DN315×250"],
        ["电熔法兰头", "DN63–DN315"],
        ["电熔钢塑转换", "DN32–DN315"],
      ],
      note: "电熔焊接需配套电熔焊机，焊接参数按管件条码执行并留存记录。",
    },
    verified: false,
  },
  {
    slug: "steel-wire-pe-pipe",
    name: "钢丝网骨架聚乙烯复合管",
    category: "water-supply",
    material: "钢丝 + PE100",
    standard: "CJ/T 189-2007",
    dnRange: [50, 800],
    dnLabel: "De 50–De 800",
    pressure: ["PN1.0", "PN1.6", "PN2.0"],
    connection: ["电熔连接", "法兰连接"],
    length: "直管 6m / 12m",
    colorDesc: "黑色，可按要求加色条",
    summary:
      "高强度钢丝缠绕成骨架、内外 PE 包覆的复合管，承压高、抗蠕变，适合长距离输水与消防给水。",
    features: [
      "钢丝骨架承压，同等压力下壁厚小于纯 PE 管",
      "内外层 PE 防腐，耐酸碱与土壤腐蚀",
      "电熔或法兰连接，接口可靠",
      "线膨胀系数低于纯塑料管，适合明装与埋地",
    ],
    applications: ["长距离输水", "消防给水", "工业供水", "矿区输送"],
    spec: {
      columns: ["公称外径 De", "可选压力等级", "常用连接"],
      rows: [
        ["De50 / De63 / De75 / De90", "PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De110 / De160", "PN1.0 / PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De200 / De250 / De315", "PN1.0 / PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De355 / De400 / De450", "PN1.0 / PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De500 / De560 / De630", "PN1.0 / PN1.6", "电熔 / 法兰"],
        ["De710 / De800", "PN1.0", "法兰"],
      ],
      note: "各口径可选压力等级以订货确认为准；配套电熔管件与钢塑转换件同批供货。",
    },
    verified: false,
  },
  {
    slug: "steel-band-pe-pipe",
    name: "孔网钢带聚乙烯复合管",
    category: "water-supply",
    material: "钢带 + PE",
    standard: "CJ/T 181-2003",
    dnRange: [50, 630],
    dnLabel: "De 50–De 630",
    pressure: ["PN1.0", "PN1.25", "PN1.6", "PN2.0"],
    connection: ["电熔连接", "法兰连接"],
    length: "直管 6m / 12m",
    colorDesc: "黑色，外壁带标识线",
    summary:
      "以冲孔钢带连续焊接成骨架、内外 PE 复合的承压管，钢塑复合结构兼顾强度与耐腐蚀。",
    features: [
      "钢带骨架提供环刚度与承压能力",
      "PE 内外层整体包覆，不接触输送介质与土壤",
      "电熔管件连接，接口与管体同寿命",
      "适合中高压输水与工业管道",
    ],
    applications: ["市政给水", "工业供水", "消防管道", "矿井排水"],
    spec: {
      columns: ["公称外径 De", "可选压力等级", "常用连接"],
      rows: [
        ["De50 / De63 / De75 / De90", "PN1.6 / PN2.0", "电熔 / 螺纹"],
        ["De110 / De160", "PN1.0 / PN1.25 / PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De200 / De250 / De315", "PN1.0 / PN1.25 / PN1.6 / PN2.0", "电熔 / 法兰"],
        ["De400 / De500 / De630", "PN1.0 / PN1.6", "电熔 / 法兰"],
      ],
      note: "各口径可选压力等级以订货确认为准。",
    },
    verified: false,
  },
  {
    slug: "hdpe-double-wall-corrugated",
    name: "HDPE 双壁波纹管",
    category: "drainage",
    material: "HDPE",
    standard: "GB/T 19472.1-2019",
    dnRange: [110, 1200],
    dnLabel: "DN/OD 110–1200",
    stiffness: ["SN4", "SN6", "SN8"],
    connection: ["承插胶圈", "热熔带", "承插电熔"],
    length: "直管 6m / 9m",
    colorDesc: "外壁黑色、内壁蓝色或白色（可按要求）",
    summary:
      "外壁波纹、内壁光滑的结构壁管，环刚度高、重量轻，是市政雨污水与埋地排水的主流选择。",
    features: [
      "结构壁设计，同等环刚度下用料更省、重量更轻",
      "内壁光滑，糙率低，同口径过流能力更好",
      "承插胶圈连接，施工快、接口可适应一定沉降",
      "可按埋深与荷载选择 SN4 / SN6 / SN8 等级",
    ],
    applications: ["市政污水管", "雨水排放", "雨污分流", "建筑室外排水"],
    spec: {
      columns: ["公称外径 DN/OD", "内径 mm", "可选环刚度"],
      rows: [
        ["Φ110", 98, "SN8"],
        ["Φ160", 134, "SN8"],
        ["Φ200", 195, "SN4 / SN6 / SN8"],
        ["Φ225", 223, "SN4 / SN6 / SN8"],
        ["Φ300", 295, "SN4 / SN6 / SN8"],
        ["Φ400", 395, "SN4 / SN6 / SN8"],
        ["Φ500", 495, "SN4 / SN6 / SN8"],
        ["Φ600", 590, "SN4 / SN6 / SN8"],
        ["Φ800", 785, "SN4 / SN6 / SN8"],
        ["Φ1000", 985, "SN4 / SN6 / SN8"],
        ["Φ1200", 1185, "SN4 / SN6 / SN8"],
      ],
      note: "内径为国标内径参考值；车行道下与深埋工况建议选高环刚度等级并做基础处理。",
    },
    verified: false,
  },
  {
    slug: "pp-hm-corrugated",
    name: "PP-HM 双壁波纹管",
    category: "drainage",
    material: "PP-HM",
    standard: "GB/T 35451.1-2017",
    dnRange: [200, 1200],
    dnLabel: "DN/OD 200–1200",
    stiffness: ["SN4", "SN8", "SN10", "SN12.5"],
    connection: ["承插胶圈", "热熔带"],
    length: "直管 6m",
    colorDesc: "外壁绿色、内壁白色（工程国标系列）",
    summary:
      "以 PP-HM 高模量聚丙烯成型的结构壁管，环刚度与耐热性优于 PE 材质，适合深埋与高负荷市政排水。",
    features: [
      "PP-HM 模量高，同等壁厚环刚度更高，适合深埋",
      "耐热性好，可承受较高温度的工业与生活排水",
      "内壁光滑、外壁波纹，强度与过流兼顾",
      "可做到 SN12.5，满足车行道与重载工况",
    ],
    applications: ["市政雨水", "市政污水", "深埋排水", "工业废水"],
    spec: {
      columns: ["公称外径 DN/OD", "内径 mm", "可选环刚度"],
      rows: [
        ["Φ200", 195, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ225", 223, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ300", 295, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ400", 395, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ500", 495, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ600", 590, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ800", 785, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ1000", 985, "SN4 / SN8 / SN10 / SN12.5"],
        ["Φ1200", 1185, "SN4 / SN8 / SN10 / SN12.5"],
      ],
      note: "内径为国标内径参考值；具体等级的供货口径以订单确认为准。",
    },
    verified: false,
  },
  {
    slug: "hdpe-wound-structure-b",
    name: "HDPE 缠绕结构壁增强管（B 型）",
    category: "drainage",
    material: "HDPE",
    standard: "GB/T 19472.2-2017",
    dnRange: [200, 3000],
    dnLabel: "DN200–3000",
    stiffness: ["SN4", "SN6", "SN8", "SN10", "SN12.5"],
    connection: ["承插电熔", "承插胶圈", "热熔带"],
    length: "直管 6m（大口径可定制）",
    colorDesc: "黑色（可加色条）",
    summary:
      "以 PE 缠绕成型的结构壁增强管（B 型），口径可做到 DN3000，适用于大口径埋地排水、雨水调蓄与工业排污。",
    features: [
      "缠绕成型，口径可做大，DN3000 以内可生产",
      "环刚度可选 SN4–SN12.5，适配不同埋深与荷载",
      "同口径下重量远低于混凝土管，吊装与施工更省",
      "承插电熔或胶圈连接，接口密封可靠",
    ],
    applications: ["大口径雨水管", "市政排污干管", "雨水调蓄池", "工业废水"],
    spec: {
      columns: ["公称内径 DN/ID", "可选环刚度", "常用连接"],
      rows: [
        ["DN200 / DN300", "SN4 / SN6 / SN8", "承插电熔 / 胶圈"],
        ["DN400 / DN500 / DN600", "SN4 / SN6 / SN8 / SN10", "承插电熔 / 胶圈"],
        ["DN700 / DN800 / DN900", "SN4 / SN6 / SN8 / SN10 / SN12.5", "承插电熔 / 胶圈"],
        ["DN1000 / DN1100 / DN1200", "SN4 / SN6 / SN8 / SN10 / SN12.5", "承插电熔 / 胶圈"],
        ["DN1400 / DN1500 / DN1600", "SN4 / SN6 / SN8 / SN10 / SN12.5", "承插电熔 / 热熔带"],
        ["DN1800 / DN2000 / DN2200", "SN4 / SN6 / SN8 / SN10", "热熔带 / 电熔"],
        ["DN2500 / DN2800 / DN3000", "SN4 / SN6 / SN8", "热熔带"],
      ],
      note: "大口径与特殊环刚度按订单排产，交货周期另行确认。",
    },
    verified: false,
  },
  {
    slug: "hdpe-manhole-shaft",
    name: "HDPE 中空缠绕井筒管",
    category: "drainage",
    material: "HDPE",
    standard: "GB/T 19472.2-2017",
    dnRange: [200, 1000],
    dnLabel: "DN200–1000",
    connection: ["承插胶圈", "电熔"],
    length: "直管 6m",
    colorDesc: "黑色（可加色条）",
    summary:
      "中空缠绕成型的井筒用管，环刚度高、重量轻，与塑料检查井井座、井盖配套，替代砖砌井筒。",
    features: [
      "中空缠绕结构，抗外压能力强，回填后不易变形",
      "与塑料检查井底座、井盖座同材质配套",
      "可按现场高度切割，井深调整方便",
      "内壁光滑，便于检修与清淤",
    ],
    applications: ["塑料检查井井筒", "雨污检查井", "深井井筒", "雨水口"],
    spec: {
      columns: ["产品规格", "外径 DN/OD mm", "配套"],
      rows: [
        ["DN200", 214, "井座 / 密封圈"],
        ["DN315", 315, "井座 / 密封圈"],
        ["DN450", 451, "井座 / 密封圈"],
        ["DN630", 630, "井座 / 密封圈"],
        ["DN700", 685, "井座 / 密封圈"],
        ["DN1000", 1084, "井座 / 密封圈"],
      ],
      note: "配套承插密封圈同批供应，井筒长度按现场井深切割。",
    },
    verified: false,
  },
  {
    slug: "plastic-inspection-well",
    name: "塑料检查井（加强井）",
    category: "inspection",
    material: "PP / HDPE",
    standard: "CJ/T 233-2006",
    dnRange: [200, 630],
    dnLabel: "井筒 DN200–630",
    connection: ["承插 + 胶圈", "现场开孔"],
    length: "按套供货（井座 / 井筒 / 井盖座）",
    colorDesc: "黑色 / 灰色",
    summary:
      "工厂预制的塑料检查井，井筒与支管现场开孔承插，替代砖砌井，工期短、密封好、与管道同寿命。",
    features: [
      "整体注塑井座，与管道同材质，接口不渗漏",
      "支管可现场开孔，适配不同标高与走向",
      "井型齐全：起始、直通、三通、90° 弯头、四通、汇合",
      "重量轻，两人即可安装，减少土方与养护时间",
    ],
    applications: ["市政排水", "小区雨污", "道路排水", "厂区管网"],
    spec: {
      columns: ["井筒规格", "可选支管型号", "常用井型"],
      rows: [
        ["DN200", "160B", "起始 / 直通"],
        ["DN315", "160B / 200A / 225A / 300A", "起始 / 直通 / 三通 / 90° 弯头"],
        ["DN450", "200A / 225A / 300A / 400A", "起始 / 直通 / 三通 / 四通"],
        ["DN630", "200B / 300A / 400A / 500A", "起始 / 直通 / 三通 / 四通 / 汇合"],
      ],
      note: "井盖与井座可配套供应；另有 1 米井系列，井径与井深按图纸定制。",
    },
    verified: false,
  },
  {
    slug: "well-fittings",
    name: "检查井配件",
    category: "inspection",
    material: "PP",
    standard: "参照 CJ/T 233-2006",
    dnRange: [110, 700],
    dnLabel: "Φ 110–Φ 700",
    connection: ["承插 + 胶圈"],
    length: "按件供货",
    colorDesc: "黑色",
    summary:
      "变径接头、汇合盘、转换接头与密封圈等井配套件，用于支管变径、汇合与异形接入。",
    features: [
      "与井座、支管同材质，承插后胶圈密封",
      "规格覆盖 Φ110–Φ700 常用变径组合",
      "现场无需二次加工，直接插入即可",
      "可按项目清单整包配套，减少缺件",
    ],
    applications: ["小区雨污", "市政排水", "道路排水", "接户改造"],
    spec: {
      columns: ["配件名称", "规格范围", "用途"],
      rows: [
        ["变径接头", "Φ160B / 200A / 225A / 300A / 400A", "支管变径"],
        ["汇合盘", "Φ300×160×110", "多支管汇合"],
        ["汇合接头", "300×200", "支管汇合"],
        ["转换接头", "扩口 400×700", "接口转换"],
        ["井筒密封圈", "配套 DN200–DN1000", "承插密封"],
        ["马鞍接头", "配套各规格", "中途接支管"],
      ],
      note: "非标组合可按图纸开模或现场加工。",
    },
    verified: false,
  },
  {
    slug: "composite-cover",
    name: "复合井盖井座",
    category: "inspection",
    material: "SMC 复合材料",
    standard: "GB/T 23858-2009",
    dnRange: [300, 1800],
    dnLabel: "圆形 Φ450–Φ700 / 方形 450×300–800×1200",
    connection: ["井座承插", "螺栓固定（重载）"],
    length: "按套供货（盖 + 座）",
    colorDesc: "黑色 / 灰色，可定制标识",
    summary:
      "SMC 复合材料井盖井座，防盗、耐腐蚀、无回收价值，覆盖圆形、方形与水箅系列。",
    features: [
      "复合材料无回收价值，防盗性好",
      "耐酸碱、不锈蚀，适合污水与沿海环境",
      "承载等级可选 5T / 10T / 15T / 30T",
      "表面可压印项目标识与单位名称",
    ],
    applications: ["市政道路", "小区道路", "雨污水井", "绿化带"],
    spec: {
      columns: ["类型", "规格 mm", "承载等级"],
      rows: [
        ["圆形防护井盖", "Φ450×28", "5T"],
        ["圆形防护井盖", "Φ500×40", "10T"],
        ["圆形防护井盖", "Φ600×30", "5T"],
        ["圆形防护井盖", "Φ600×50", "15T"],
        ["圆形防护井盖", "Φ700×30", "5T"],
        ["圆形防护井盖", "Φ700×50", "15T"],
        ["圆形防护井盖", "Φ700×70", "30T"],
        ["方形井盖", "450×300×30 / 600×400×40", "5T / 10T"],
        ["方形井盖", "600×600×50 / 750×450×30", "15T / 5T"],
        ["方形井盖", "800×600×50 / 800×1200×50", "15T"],
        ["水箅盖", "450×300×40", "10T"],
      ],
      note: "注塑井盖系列可按需配套；承载等级依据使用位置选择，车行道应选 15T 及以上。",
    },
    verified: false,
  },
  {
    slug: "water-meter-box",
    name: "集成式水表箱",
    category: "inspection",
    material: "HDPE",
    standard: "参照 CJ/T 234-2007",
    dnRange: [1, 8],
    dnLabel: "一路 – 八路",
    connection: ["承插", "螺栓固定"],
    length: "按套供货（箱体 + 盖板）",
    colorDesc: "黑色 / 灰色",
    summary:
      "HDPE 集成式水表箱与水表盖，用于小区、村镇集中水表安装，防雨防盗、便于抄表与检修。",
    features: [
      "整体注塑，壁厚均匀，抗压不易变形",
      "箱盖可加锁，防雨防尘，便于抄表",
      "一路至八路多种规格，适配不同户数",
      "另有智慧水务密封防水系列，可选更大安装空间",
    ],
    applications: ["小区水表入户", "村镇集中水表", "庭院管网", "二次供水"],
    spec: {
      columns: ["产品名称", "箱体尺寸 mm", "水表盖尺寸 mm"],
      rows: [
        ["一路水表箱 D", "484×283×200", "445×245×30"],
        ["一路水表箱 G", "484×283×253", "445×245×30"],
        ["两路水表箱", "570×420×303", "500×350"],
        ["四路水表箱", "670×570×303", "600×500"],
        ["六路水表箱", "920×710×303", "640×420 ×2"],
        ["智慧水务四路水表箱", "670×670×350", "670×670"],
      ],
      note: "表箱路数与箱体尺寸可按项目户数组合；智慧水务系列为密封防水结构。",
    },
    verified: false,
  },
  {
    slug: "mpp-power-pipe",
    name: "MPP 电力护套管",
    category: "power-telecom",
    material: "MPP",
    standard: "DL/T 802.7-2010",
    dnRange: [110, 200],
    dnLabel: "Φ 110–200",
    connection: ["热熔对接", "承插 + 管枕"],
    length: "直管 6m / 9m，可盘卷",
    colorDesc: "橙色 / 黑色（可按要求）",
    summary:
      "改性聚丙烯电力护套管，耐高温、抗外压，开挖与非开挖（顶管）两种工艺均有对应规格。",
    features: [
      "耐热性好，电缆故障时不易软化变形",
      "抗外压与抗冲击，适合埋深较大的排管",
      "非开挖顶管工艺专用壁厚，减少路面开挖",
      "内壁光滑，穿缆阻力小，可配管枕固定间距",
    ],
    applications: ["城市电网入地", "变电站出线", "道路排管", "园区管廊"],
    spec: {
      columns: ["规格 mm", "壁厚 mm", "可选工艺"],
      rows: [
        ["Φ110", 4, "开挖 / 非开挖"],
        ["Φ110", 5, "开挖 / 非开挖"],
        ["Φ110", 6, "开挖 / 非开挖"],
        ["Φ110", 8, "开挖 / 非开挖"],
        ["Φ160", 5, "开挖 / 非开挖"],
        ["Φ160", 6, "开挖 / 非开挖"],
        ["Φ160", 8, "开挖 / 非开挖"],
        ["Φ160", 10, "开挖 / 非开挖"],
        ["Φ175", 6, "开挖 / 非开挖"],
        ["Φ175", 8, "开挖 / 非开挖"],
        ["Φ175", 10, "开挖 / 非开挖"],
        ["Φ175", 12, "开挖 / 非开挖"],
        ["Φ200", 8, "开挖 / 非开挖"],
        ["Φ200", 10, "开挖 / 非开挖"],
        ["Φ200", 12, "开挖 / 非开挖"],
        ["Φ200", 14, "开挖 / 非开挖"],
        ["Φ200", 16, "开挖 / 非开挖"],
      ],
      note: "非开挖顶管应选加厚规格并配套管枕；接头采用热熔对接，焊口参数按工艺卡执行。",
    },
    section: { dn: 160, en: 8, sdr: "—", pn: "DL/T 802.7" },
    verified: false,
  },
  {
    slug: "cpvc-power-pipe",
    name: "CPVC 电力护套管",
    category: "power-telecom",
    material: "PVC-C",
    standard: "DL/T 802.3-2007",
    dnRange: [50, 200],
    dnLabel: "Φ 50–200",
    connection: ["承插胶粘", "承插胶圈"],
    length: "直管 6m",
    colorDesc: "橙红色",
    summary:
      "氯化聚氯乙烯电力护套管，耐高温、阻燃、强度高，常用于变电站出线、电缆沟与埋地排管。",
    features: [
      "维卡软化温度高，电缆过热时不易变形",
      "阻燃离火自熄，适合电缆密集敷设段",
      "壁厚均匀、环刚度好，埋深适应性强",
      "承插胶粘连接，接口强度高、施工简单",
    ],
    applications: ["变电站出线", "电缆沟排管", "道路照明", "厂区电缆"],
    spec: {
      columns: ["规格 mm", "壁厚 mm", "常用连接"],
      rows: [
        ["Φ50", 3, "承插胶粘"],
        ["Φ75", 3, "承插胶粘"],
        ["Φ110", 4, "承插胶粘"],
        ["Φ110", 5, "承插胶粘"],
        ["Φ160", 5, "承插胶粘"],
        ["Φ160", 6, "承插胶粘"],
        ["Φ160", 7, "承插胶粘"],
        ["Φ160", 8, "承插胶粘"],
        ["Φ200", 6, "承插胶粘"],
        ["Φ200", 8, "承插胶粘"],
        ["Φ200", 10, "承插胶粘"],
        ["Φ200", 11, "承插胶粘"],
      ],
      note: "另有 UPVC 波纹管 Φ110（4 级 / 8 级）可作通信与穿线套管。",
    },
    section: { dn: 160, en: 5, sdr: "—", pn: "DL/T 802.3" },
    verified: false,
  },
  {
    slug: "seven-hole-pipe",
    name: "HDPE 七孔梅花管",
    category: "power-telecom",
    material: "HDPE",
    standard: "YD/T 841.5-2016",
    dnRange: [110, 110],
    dnLabel: "Φ110（7 孔）",
    connection: ["承插 + 直接头"],
    length: "直管 6m",
    colorDesc: "白色 / 灰色 / 黑色",
    summary:
      "一次挤出成型的七孔子管结构，一趟开挖即可敷设多根光缆，是通信管道与小区弱电的主流选择。",
    features: [
      "7 个子管一体成型，空间利用率高",
      "各子管独立穿缆，互不干扰，便于分缆管理",
      "内壁光滑，穿缆与后期抽换方便",
      "配套直接头与管枕，接口密封、间距固定",
    ],
    applications: ["通信管道", "小区弱电", "道路通信", "园区管廊"],
    spec: {
      columns: ["规格 mm", "壁厚 mm", "配套件"],
      rows: [
        ["Φ110", 1.8, "直接头 / 管枕"],
        ["Φ110", 2.0, "直接头 / 管枕"],
      ],
      note: "子管孔径按常用 Φ32 设计，可按光缆芯数选择壁厚。",
    },
    section: { dn: 110, en: 1.8, sdr: "—", pn: "YD/T 841.5" },
    verified: false,
  },
  {
    slug: "carbon-corrugated-duct",
    name: "穿线碳素波纹管",
    category: "power-telecom",
    material: "PE",
    standard: "参照 YD/T 841",
    dnRange: [50, 200],
    dnLabel: "Φ 50–200",
    connection: ["承插", "直接头"],
    length: "卷装 50m / 100m / 200m",
    colorDesc: "黑色（碳素）",
    summary:
      "碳素增强 PE 波纹管，柔韧可弯曲，适合穿线套管、园林绿化与建筑预埋等场景。",
    features: [
      "波纹结构可弯曲，绕障碍敷设不需弯头",
      "碳素增强，抗压与抗老化性能好",
      "卷装供货，长距离敷设接头少",
      "重量轻，人工即可布放",
    ],
    applications: ["穿线套管", "建筑预埋", "园林绿化", "通信支管"],
    spec: {
      columns: ["规格 mm", "壁厚 mm", "卷长 m"],
      rows: [
        ["Φ50", "加厚 2.6 / 特厚 3.5", 200],
        ["Φ75", "加厚 3.5 / 特厚 4.0", 200],
        ["Φ110", "加厚 5.2 / 特厚 6.0", 100],
        ["Φ150", "加厚 12 / 特厚 14", 50],
        ["Φ175", "加厚 16 / 特厚 18", 50],
        ["Φ200", "加厚 18 / 特厚 22", 50],
      ],
      note: "大口径按卷长分段供货，可按敷设距离选择卷长减少接头。",
    },
    verified: false,
  },
  {
    slug: "pe-gas-pipe",
    name: "PE100 燃气管材",
    category: "gas",
    material: "PE100",
    standard: "GB 15558.1-2015",
    dnRange: [20, 630],
    pressure: ["SDR26", "SDR21", "SDR17", "SDR11"],
    connection: ["电熔连接", "热熔对接"],
    length: "直管 6m / 12m，盘管 100m",
    colorDesc: "黄色，或黑色 + 黄色色条（燃气标识）",
    summary:
      "燃气用埋地聚乙烯管材，韧性好、接口可靠、耐土壤腐蚀，用于城镇燃气中低压输配与庭院入户。",
    features: [
      "执行 GB 15558.1，原料与壁厚按燃气专用要求控制",
      "电熔/热熔接口密封可靠，可留接口追溯记录",
      "柔韧性好，可随地形蛇形敷设，减少接头",
      "黄色标识清晰，便于运行期识别与巡检",
    ],
    applications: ["城镇燃气中压管", "庭院入户管", "工业供气", "燃气改造"],
    spec: gasMatrix(GAS_DNS, [26, 21, 17, 11]),
    section: { dn: 160, en: 14.5, sdr: "SDR11", pn: "GB 15558.1" },
    verified: false,
  },
];

export function getProduct(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function productsByCategory(category: string) {
  return products.filter((p) => p.category === category);
}

export function getCategory(slug: string) {
  return categories.find((c) => c.slug === slug);
}

export const allMaterials = Array.from(new Set(products.map((p) => p.material)));
