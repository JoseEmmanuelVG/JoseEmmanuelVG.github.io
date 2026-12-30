// components/SocialLink.tsx
type Props = {
  href: string;
  label: string;
  sub?: string;
  icon?: string;
  className?: string;
};

export default function SocialLink({
  href,
  label,
  sub,
  icon,
  className = "",
}: Props) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`group flex min-h-12 items-center gap-3 rounded-xl border border-border bg-surface px-3 py-2 shadow-card transition-colors hover:border-slate-300 hover:bg-muted-surface ${className}`}
    >
      <div
        aria-hidden="true"
        className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted-surface text-xs font-semibold text-muted-foreground group-hover:bg-slate-200"
      >
        {icon ?? "↗"}
      </div>
      <div className="min-w-0">
        <div className="truncate text-sm font-medium text-foreground">{label}</div>
        {sub ? (
          <div className="truncate text-xs text-muted-foreground">{sub}</div>
        ) : null}
      </div>
    </a>
  );
}
