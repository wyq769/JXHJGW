import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import FloatingBar from "@/components/FloatingBar";
import PageTransition from "@/components/PageTransition";
import SkipLink from "@/components/SkipLink";
import { site } from "@/content/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.domain),
  title: {
    default: "江西惠洁管业科技有限公司 | 塑料管道制造 · 给水/排水排污/检查井/电力通讯/燃气",
    template: `%s | ${site.brand}`,
  },
  description:
    "江西惠洁管业科技有限公司专注塑料管道制造，产品覆盖给水管材管件、排水排污结构壁管、塑料检查井与配套、电力通讯护套管与燃气管材，口径 DN20–DN3000，提供口径/壁厚/材质规格选型与技术支持。",
  keywords: [
    "江西惠洁管业",
    "惠洁管业",
    "塑料管道",
    "PE给水管",
    "HDPE双壁波纹管",
    "MPP电力管",
    "PE燃气管",
    "塑料检查井",
    "永修管材厂家",
  ],
  openGraph: {
    type: "website",
    locale: "zh_CN",
    siteName: site.name,
    title: "江西惠洁管业科技有限公司",
    description: "塑料管道制造 · 给水/排水排污/检查井/电力通讯/燃气 · DN20–DN3000",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="zh-CN">
      <body id="top">
        <SkipLink />
        <Header />
        <main id="main-content" tabIndex={-1} className="outline-none">
          <PageTransition>{children}</PageTransition>
        </main>
        <Footer />
        <FloatingBar />
      </body>
    </html>
  );
}
