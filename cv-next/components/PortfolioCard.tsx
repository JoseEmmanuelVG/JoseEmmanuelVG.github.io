import Link from "next/link";

type PortfolioCardProps = {
  title: string;
  description: string;
  href: string;
  icon: "projects" | "credentials" | "publications" | "blog";
};

function PortfolioIcon({ name }: { name: PortfolioCardProps["icon"] }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="size-6"
    >
      {name === "projects" ? (
        <>
          <rect x="3.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="3.5" width="7" height="7" rx="1" />
          <rect x="3.5" y="13.5" width="7" height="7" rx="1" />
          <rect x="13.5" y="13.5" width="7" height="7" rx="1" />
        </>
      ) : null}
      {name === "credentials" ? (
        <>
          <circle cx="12" cy="8" r="5" />
          <path d="m8.6 11.7-.8 8.8 4.2-2.5 4.2 2.5-.8-8.8" />
        </>
      ) : null}
      {name === "publications" ? (
        <>
          <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v17H6.5A2.5 2.5 0 0 0 4 22z" />
          <path d="M4 5.5v14A2.5 2.5 0 0 1 6.5 17H20" />
          <path d="M8 7h8M8 10h8" />
        </>
      ) : null}
      {name === "blog" ? (
        <>
          <circle cx="12" cy="12" r="9" />
          <path d="M3.5 12h17M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
        </>
      ) : null}
    </svg>
  );
}

export default function PortfolioCard({
  title,
  description,
  href,
  icon,
}: PortfolioCardProps) {
  const isExternal = /^https?:\/\//.test(href);
  const className =
    "group flex h-full flex-col rounded-card border border-border bg-surface p-5 shadow-card transition-colors hover:border-slate-300 hover:bg-muted-surface hover:shadow-card-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring";
  const content = (
    <>
      <span className="flex size-11 items-center justify-center rounded-xl bg-muted-surface text-accent">
        <PortfolioIcon name={icon} />
      </span>
      <span className="mt-4 flex items-center justify-between gap-3">
        <span className="text-card-heading font-semibold text-foreground">
          {title}
        </span>
        <span
          aria-hidden="true"
          className="shrink-0 text-lg text-muted-foreground transition-transform group-hover:translate-x-1"
        >
          →
        </span>
      </span>
      <span className="mt-2 text-sm leading-6 text-muted-foreground">
        {description}
      </span>
    </>
  );

  return isExternal ? (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`${title} (opens in a new tab)`}
      className={className}
    >
      {content}
    </a>
  ) : (
    <Link href={href} className={className}>
      {content}
    </Link>
  );
}
