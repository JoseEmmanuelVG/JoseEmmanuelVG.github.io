import { useId } from "react";

type SectionProps = {
  title: string;
  children: React.ReactNode;
  description?: string;
  className?: string;
};

export default function Section({
  title,
  children,
  description,
  className = "",
}: SectionProps) {
  const headingId = useId();

  return (
    <section aria-labelledby={headingId} className={`mb-8 ${className}`}>
      <header className="mb-4 space-y-1">
        <h2 id={headingId} className="text-section-heading font-semibold">
          {title}
        </h2>
        {description ? (
          <p className="text-supporting text-muted-foreground">{description}</p>
        ) : null}
      </header>
      {children}
    </section>
  );
}
