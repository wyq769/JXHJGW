export type ProductPhoto = {
  /** 已获授权并确认对应到现有产品的实物资料图 */
  src: string;
  /** 无障碍文本与图片说明都应描述画面本身，不用于推断规格 */
  alt: string;
  caption: string;
  source: string;
  kind: "product";
};

/**
 * 产品实物资料图。
 *
 * 这里只收录能够对应到现有 18 款产品、且已确认可用于官网的图片；
 * 未收录外观图的产品由页面显示结构示意，不使用相近型号或场景图替代。
 * 后续补充经确认的图片时，只需为对应 slug 增加图片条目，不需改动页面结构。
 */
export const productPhotos: Partial<Record<string, ProductPhoto[]>> = {
  "pe-water-pipe": [
    {
      src: "/images/products/pe-water-pipe-and-fittings.jpg",
      alt: "黑色PE给水管材及配套弯头、管件实物",
      caption: "PE给水管材与配套管件实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "pe-water-fitting": [
    {
      src: "/images/products/pe-water-pipe-and-fittings.jpg",
      alt: "黑色PE给水弯头、三通及配套管材实物",
      caption: "PE给水管件与配套管材实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "steel-wire-pe-pipe": [
    {
      src: "/images/products/steel-wire-pe.jpg",
      alt: "成排堆放的钢丝网骨架聚乙烯复合管，黑色管口清晰可见",
      caption: "钢丝网骨架聚乙烯复合管实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "hdpe-double-wall-corrugated": [
    {
      src: "/images/products/hdpe-double-wall.jpg",
      alt: "成排堆放的HDPE双壁波纹管，外壁黑色波纹、内壁黄色",
      caption: "HDPE双壁波纹管实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "pp-hm-corrugated": [
    {
      src: "/images/products/pp-hm.jpg",
      alt: "成排堆放的PP-HM双壁波纹管，外壁绿色波纹、内壁白色",
      caption: "PP-HM双壁波纹管实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "plastic-inspection-well": [
    {
      src: "/images/products/inspection-well.jpg",
      alt: "两只黑色HDPE塑料检查井井座与井筒组件",
      caption: "塑料检查井（加强井）实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "mpp-power-pipe": [
    {
      src: "/images/products/mpp-power-pipe.jpg",
      alt: "成排堆放的橙红色MPP电力电缆护套管",
      caption: "MPP电力护套管实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "seven-hole-pipe": [
    {
      src: "/images/products/seven-hole-pipe.jpg",
      alt: "成排堆放的白色HDPE七孔梅花管",
      caption: "HDPE七孔梅花管实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
  "pe-gas-pipe": [
    {
      src: "/images/products/pe-gas-pipe.jpg",
      alt: "成排堆放的黑色PE100燃气管材，管口清晰可见",
      caption: "PE100燃气管材实物资料图",
      source: "企业画册资料图",
      kind: "product",
    },
  ],
};

export function getProductPhotos(slug: string): ProductPhoto[] {
  return productPhotos[slug] ?? [];
}
