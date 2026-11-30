import Link from "next/link";

type Item = { label: string; href?: string };

export default function Breadcrumb({ items, action }: { items: Item[]; action?: { href: string; label: string } }) {
  return (
    <nav className="border-b border-line bg-soft">
      <div className="container-x flex h-11 items-center justify-between gap-4 overflow-hidden whitespace-nowrap text-[12px] text-ink-3">
        <div className="flex items-center gap-2 overflow-hidden">
          <Link href="/" className="hover:text-brand">
            首页
          </Link>
          {items.map((it) => (
            <span key={it.label} className="flex items-center gap-2">
              <span className="text-line">/</span>
              {it.href ? (
                <Link href={it.href} className="hover:text-brand">
                  {it.label}
                </Link>
              ) : (
                <span className="text-ink-2">{it.label}</span>
              )}
            </span>
          ))}
        </div>
        {action ? (
          <Link href={action.href} className="shrink-0 text-brand transition-opacity hover:opacity-80">
            {action.label}
          </Link>
        ) : null}
      </div>
    </nav>
  );
}
