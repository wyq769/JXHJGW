export type InquiryPayload = {
  name: string;
  company?: string;
  phone: string;
  demand: "pipe" | "solution" | "sample" | "other";
  product?: string;
  dn?: string;
  pn?: string;
  quantity?: string;
  message?: string;
  pageUrl?: string;
  ts?: number;
};

export type InquiryResult = { ok: boolean; id?: string; error?: string; mode?: "sent" | "draft" };

export const demandLabels: Record<InquiryPayload["demand"], string> = {
  pipe: "管材询价",
  solution: "方案与选型",
  sample: "样品与技术资料",
  other: "其他",
};

/** Format an inquiry as plain text for local summary/copy; never logs personal data. */
export function formatInquiryText(payload: InquiryPayload): string {
  const lines: (string | undefined)[] = [
    `需求类型：${demandLabels[payload.demand]}`,
    `联系人：${payload.name}`,
    payload.company ? `公司：${payload.company}` : undefined,
    `手机：${payload.phone}`,
    payload.product ? `产品：${payload.product}` : undefined,
    payload.dn ? `口径：${payload.dn}` : undefined,
    payload.pn ? `压力 / 环刚度：${payload.pn}` : undefined,
    payload.quantity ? `数量：${payload.quantity}` : undefined,
    payload.message ? `需求说明：${payload.message}` : undefined,
  ];
  return lines.filter((line): line is string => Boolean(line)).join("\n");
}

/**
 * 询价入口：配置了企业微信机器人 Webhook 时发送到该地址；
 * 未配置时仅在浏览器内整理为可复制的询价单，不宣称已发送或已收到。
 */
export async function submitInquiry(payload: InquiryPayload): Promise<InquiryResult> {
  const webhook = process.env.NEXT_PUBLIC_WECOM_WEBHOOK;

  if (!webhook) {
    return { ok: true, id: "draft", mode: "draft" };
  }

  const body = { ...payload, ts: Date.now(), pageUrl: typeof window !== "undefined" ? window.location.href : "" };
  try {
    const res = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        msgtype: "markdown",
        markdown: {
          content: [
            "**官网询价**",
            `> 需求：${demandLabels[body.demand]}`,
            `> 姓名：${body.name}`,
            `> 公司：${body.company || "-"}`,
            `> 电话：${body.phone}`,
            `> 产品：${body.product || "-"} ${body.dn || ""} ${body.pn || ""}`,
            `> 数量：${body.quantity || "-"}`,
            `> 留言：${body.message || "-"}`,
            `> 来源：${body.pageUrl}`,
          ].join("\n"),
        },
      }),
    });
    if (!res.ok) return { ok: false, error: "提交失败，请致电 18178925551" };
    return { ok: true, id: String(Date.now()), mode: "sent" };
  } catch {
    return { ok: false, error: "网络异常，请稍后重试或直接致电 18178925551" };
  }
}
