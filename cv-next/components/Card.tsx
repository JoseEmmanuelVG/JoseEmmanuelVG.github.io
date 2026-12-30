type CardProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "interactive";
};

export default function Card({
  children,
  className = "",
  variant = "default",
}: CardProps) {
  const interactiveStyles =
    variant === "interactive"
      ? "transition-colors hover:border-slate-300 hover:shadow-card-hover focus-within:ring-2 focus-within:ring-focus-ring focus-within:ring-offset-2"
      : "";

  return (
    <article
      className={`rounded-card border border-border bg-surface p-5 shadow-card ${interactiveStyles} ${className}`}
    >
      {children}
    </article>
  );
}
