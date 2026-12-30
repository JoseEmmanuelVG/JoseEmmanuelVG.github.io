type BadgeProps = {
  children: React.ReactNode;
  className?: string;
  variant?: "default" | "accent" | "muted";
};

const variants = {
  default: "border-border bg-muted-surface text-muted-foreground",
  accent: "border-accent/20 bg-accent/10 text-accent",
  muted: "border-transparent bg-muted-surface text-muted-foreground",
};

export default function Badge({
  children,
  className = "",
  variant = "default",
}: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-1 text-metadata font-medium ${variants[variant]} ${className}`}
    >
      {children}
    </span>
  );
}
