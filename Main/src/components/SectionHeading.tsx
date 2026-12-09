import Link from "next/link";
import Reveal from "@/components/Reveal";

export default function SectionHeading({
  eyebrow,
  title,
  desc,
  moreHref,
  moreLabel = "查看全部",
  light = false,
  num,
}: {
  eyebrow?: string;
  title: string;
  desc?: string;
  moreHref?: string;
  moreLabel?: string;
  light?: boolean;
  num?: string;
}) {
  return (
    <Reveal className="relative mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between">
      {num && (
        <span className={`sec-num hidden md:block ${light ? "sec-num-light" : ""}`} aria-hidden="true">
          {num}
        </span>
      )}
      <div className="relative max-w-2xl">
        {eyebrow && (
          <p className={`eyebrow ${light ? "text-white/70" : ""}`}>
            {eyebrow}
          </p>
        )}
        <h2 className={`h2 mt-2 ${light ? "text-white" : "text-ink"}`}>{title}</h2>
        {desc && (
          <p className={`mt-3 text-[14px] leading-[1.9] ${light ? "text-white/60" : "text-ink-2"}`}>{desc}</p>
        )}
      </div>
      {moreHref && (
        <Link
          href={moreHref}
          className={`group inline-flex shrink-0 items-center gap-1.5 border-b border-transparent pb-0.5 text-[14px] transition-colors ${
            light
              ? "text-white/80 hover:border-white/40 hover:text-white"
              : "text-brand hover:border-brand/40 hover:text-brand-dark"
          }`}
        >
          {moreLabel}
          <span className="transition-transform group-hover:translate-x-1">&rarr;</span>
        </Link>
      )}
    </Reveal>
  );
}