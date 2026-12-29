"use client";

import { useState } from "react";
import { products } from "@/content/products";
import { site } from "@/content/site";
import { demandLabels, formatInquiryText, submitInquiry, type InquiryResult } from "@/lib/inquiry";

const demands = (["pipe", "solution", "sample", "other"] as const).map((value) => ({ value, label: demandLabels[value] }));
const inputClass = "h-11 w-full rounded-xs border border-line bg-white px-3 text-[14px] outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/10";

export default function InquiryForm({
  defaultProduct,
  compact = false,
  dnOptions,
  pnOptions,
}: {
  defaultProduct?: string;
  compact?: boolean;
  dnOptions?: string[];
  pnOptions?: string[];
}) {
  const [state, setState] = useState<"idle" | "loading" | "done" | "error">("idle");
  const [error, setError] = useState("");
  const [result, setResult] = useState<InquiryResult | null>(null);
  const [copied, setCopied] = useState(false);
  const [form, setForm] = useState({
    name: "",
    company: "",
    phone: "",
    demand: "pipe" as (typeof demands)[number]["value"],
    product: defaultProduct ?? "",
    dn: "",
    pn: "",
    quantity: "",
    message: "",
  });

  const set = (key: keyof typeof form, value: string) => setForm((current) => ({ ...current, [key]: value }));
  const summary = formatInquiryText(form);

  const onSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!form.name.trim() || !/^1[3-9]\d{9}$/.test(form.phone.trim())) {
      setError("请填写姓名与有效的 11 位手机号码");
      setState("error");
      return;
    }
    setState("loading");
    setError("");
    const response = await submitInquiry(form);
    if (response.ok) {
      setResult(response);
      setCopied(false);
      setState("done");
    } else {
      setError(response.error ?? "提交失败");
      setState("error");
    }
  };

  const copySummary = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
      setError("浏览器未允许自动复制，请长按或手动选择上方文字复制");
    }
  };

  if (state === "done" && result) {
    if (result.mode === "draft") {
      return (
        <div className="rounded-xs border border-brand/20 bg-brand-tint p-6 md:p-8">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-brand text-[16px] font-semibold text-white">i</div>
            <div>
              <h3 className="text-[18px] font-semibold text-ink">询价信息已整理</h3>
              <p className="mt-1.5 max-w-2xl text-[13px] leading-relaxed text-ink-2">
                {compact
                  ? "内容仅在当前浏览器内整理，尚未发送。"
                  : "当前未配置在线接收，以下内容仅在浏览器内整理，尚未发送给销售团队。请复制后通过短信发送给联系人，或直接致电。"}
              </p>
            </div>
          </div>
          <pre className="mt-5 max-h-64 overflow-auto whitespace-pre-wrap break-words rounded-xs border border-brand/15 bg-white p-4 font-sans text-[13px] leading-[1.9] text-ink-2">{summary}</pre>
          {error && <p className="mt-2 text-[12px] text-accent">{error}</p>}
          <div className="mt-5 flex flex-wrap items-center gap-3">
            <button type="button" onClick={copySummary} className="btn-primary h-10 px-5">
              {copied ? "已复制，可粘贴发送" : "复制询价内容"}
            </button>
            <a href={`tel:${site.phone}`} className="btn-outline h-10 px-5">致电 {site.phoneDisplay}</a>
            <button
              type="button"
              onClick={() => {
                setState("idle");
                setResult(null);
                setError("");
              }}
              className="text-[13px] text-brand hover:underline"
            >
              返回修改
            </button>
          </div>
        </div>
      );
    }

    return (
      <div className="rounded-xs border border-brand/20 bg-brand-tint p-8 text-center">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-brand text-[20px] text-white">✓</div>
        <h3 className="text-[18px] font-semibold text-ink">询价已提交</h3>
        <p className="mx-auto mt-2 max-w-md text-[13px] leading-relaxed text-ink-2">
          我们已收到您的需求，工作人员将在工作时间内通过您预留的手机号与您联系。如需加急，请直接致电
          <a href={`tel:${site.phone}`} className="num mx-1 font-semibold text-brand">{site.phoneDisplay}</a>
          （{site.contactName}）。
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="space-y-4" noValidate>
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">联系人 <i className="not-italic text-accent">*</i></span>
          <input value={form.name} onChange={(e) => set("name", e.target.value)} className={inputClass} placeholder="请输入姓名" autoComplete="name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">手机号码 <i className="not-italic text-accent">*</i></span>
          <input
            value={form.phone}
            onChange={(e) => set("phone", e.target.value.replace(/[^\d]/g, "").slice(0, 11))}
            inputMode="numeric"
            className={`${inputClass} num`}
            placeholder="用于接收报价联系"
            autoComplete="tel"
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">公司名称</span>
          <input value={form.company} onChange={(e) => set("company", e.target.value)} className={inputClass} placeholder="选填" autoComplete="organization" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">需求类型</span>
          <select value={form.demand} onChange={(e) => set("demand", e.target.value)} className={inputClass}>
            {demands.map((d) => <option key={d.value} value={d.value}>{d.label}</option>)}
          </select>
        </label>
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">产品</span>
          <select value={form.product} onChange={(e) => set("product", e.target.value)} className={inputClass}>
            <option value="">请选择（可留空）</option>
            {products.map((p) => <option key={p.slug} value={p.name}>{p.name}</option>)}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">口径 DN</span>
          {dnOptions?.length ? (
            <select value={form.dn} onChange={(e) => set("dn", e.target.value)} className={inputClass}>
              <option value="">请选择</option>
              {dnOptions.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          ) : (
            <input value={form.dn} onChange={(e) => set("dn", e.target.value)} className={inputClass} placeholder="如 DN315" />
          )}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-[13px] text-ink-2">{pnOptions?.length ? "压力 / 环刚度" : "数量"}</span>
          {pnOptions?.length ? (
            <select value={form.pn} onChange={(e) => set("pn", e.target.value)} className={inputClass}>
              <option value="">请选择</option>
              {pnOptions.map((d) => <option key={d} value={d}>{d}</option>)}
            </select>
          ) : (
            <input value={form.quantity} onChange={(e) => set("quantity", e.target.value)} className={inputClass} placeholder="如 2000 米" />
          )}
        </label>
      </div>

      <label className="block">
        <span className="mb-1.5 block text-[13px] text-ink-2">需求说明</span>
        <textarea
          value={form.message}
          onChange={(e) => set("message", e.target.value)}
          rows={compact ? 3 : 4}
          className="w-full rounded-xs border border-line px-3 py-2.5 text-[14px] outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/10"
          placeholder="项目地点、介质、埋设条件、工期或其他需要说明的事项"
        />
      </label>

      {state === "error" && <p className="text-[13px] text-accent" role="alert">{error}</p>}

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" disabled={state === "loading"} className="btn-accent px-8 disabled:opacity-60">
          {state === "loading" ? "正在整理…" : "提交询价"}
        </button>
        <p className="text-[12.5px] text-ink-3">
          或直接致电
          <a href={`tel:${site.phone}`} className="num mx-1 font-semibold text-brand">{site.phoneDisplay}</a>
          （{site.contactName}）
        </p>
      </div>
      <p className="text-[12px] leading-relaxed text-ink-3">
        手机号仅用于本次业务联系。未配置在线接收时，表单只会在浏览器内整理为询价单，不会自动上传或发送；请勿填写身份证号、银行卡号等无关敏感信息。
      </p>
    </form>
  );
}
