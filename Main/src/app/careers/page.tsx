import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: "加入我们 · 招聘岗位",
  description: `${site.name}招聘：销售、业务员、挤出机操作工、水电工。工作地点：江西省九江市永修县。薪资面议。`,
};

const jobs = [
  {
    t: "销售",
    place: "九江 / 南昌",
    salary: "面议",
    req: [
      "负责市政给排水、电力排管、燃气等工程渠道的客户开发与维护",
      "有管材、建材或市政工程渠道销售经验者优先，能看懂管材规格表",
      "能适应短期出差，持有 C1 驾照优先",
      "薪资结构：底薪 + 提成，具体面议",
    ],
  },
  {
    t: "业务员",
    place: "九江及周边县市",
    salary: "面议",
    req: [
      "跑市场、跟订单、跟进回款，维护区域内经销商与施工队关系",
      "沟通表达清楚，能吃苦、能出差，接受从零开始学产品",
      "应届毕业生可培养，有师傅带",
      "薪资结构：底薪 + 提成，具体面议",
    ],
  },
  {
    t: "挤出机操作工",
    place: "九江永修（厂区）",
    salary: "面议",
    req: [
      "负责 PE / PVC-U 管材挤出线操作、开机换模与日常点检",
      "能判断壁厚不均、外径超差、表面缺陷等常见异常",
      "接受倒班，有管材厂经验者优先，无经验可培训",
      "薪资面议，按班次与技能等级确定",
    ],
  },
  {
    t: "水电工",
    place: "九江永修（厂区）",
    salary: "面议",
    req: [
      "负责厂区配电、照明、水泵与冷却水路的日常维护和故障处理",
      "熟悉车间设备电气控制，持电工证者优先",
      "能处理空压机、循环水泵、行车等辅助设备的常见问题",
      "薪资面议，具体按经验与证书情况确定",
    ],
  },
];

const perks = ["五险", "带薪培训", "工作餐与宿舍", "节日福利", "工龄补贴", "岗位晋升通道"];

export default function CareersPage() {
  return (
    <>
      <Breadcrumb items={[{ label: "关于我们", href: "/about/" }, { label: "加入我们" }]} />
      <section className="border-b border-line bg-white">
        <div className="container-x py-12 md:py-16">
          <p className="eyebrow">CAREERS</p>
          <h1 className="h1 mt-3 text-ink">加入我们</h1>
          <p className="lead mt-5 max-w-3xl">
            我们是一家 2023 年成立的管材制造企业，团队不大，但每个岗位都要对「参数说得清」负责。
            如果你愿意在一根管子上把事情做扎实，欢迎加入。
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container-x grid gap-10 md:grid-cols-12">
          <div className="md:col-span-8">
            <p className="eyebrow">在招岗位</p>
            <h2 className="h2 mt-2 text-ink">当前开放 {jobs.length} 个岗位 · 薪资面议</h2>
            <div className="mt-6 divide-y divide-line rounded-xs border border-line">
              {jobs.map((j) => (
                <div key={j.t} className="p-6">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="text-[16px] font-semibold text-ink">{j.t}</h3>
                    <p className="text-[12.5px] text-ink-3">
                      {j.place} · 薪资 <span className="text-ink">{j.salary}</span>
                    </p>
                  </div>
                  <ul className="mt-3 space-y-1.5">
                    {j.req.map((r) => (
                      <li key={r} className="flex gap-2 text-[13px] leading-[1.85] text-ink-2">
                        <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-brand" />
                        {r}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          <aside className="md:col-span-4">
            <div className="rounded-xs border border-line bg-soft p-6">
              <h3 className="text-[15px] font-semibold text-ink">薪酬与福利</h3>
              <p className="mt-2 text-[12.5px] leading-[1.9] text-ink-2">
                所有岗位薪资<span className="font-semibold text-ink">面议</span>，按经验、证书与班次确定；以下福利为常规项。
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {perks.map((p) => (
                  <span key={p} className="tag">
                    {p}
                  </span>
                ))}
              </div>
              <div className="mt-6 border-t border-line pt-4 text-[12.5px] leading-[1.9] text-ink-2">
                <p>投递方式：</p>
                <p className="mt-1">
                  电话/微信 <span className="num font-semibold text-ink">{site.phoneDisplay}</span>
                </p>
                <p>邮箱 {site.email}</p>
                <p className="mt-2 text-ink-3">请注明应聘岗位，附简历或工作经历简述。</p>
              </div>
              <Link href="/contact/" className="btn-primary mt-5 w-full justify-center">
                联系我们
              </Link>
            </div>
            <div className="mt-4 rounded-xs border border-l-2 border-line border-l-brand p-5 text-[12.5px] leading-[1.9] text-ink-2">
              本页面所列岗位为长期招聘方向，具体在招情况以电话沟通为准。
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}