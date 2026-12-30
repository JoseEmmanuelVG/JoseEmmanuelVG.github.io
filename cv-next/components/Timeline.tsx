import Image from "next/image";
import Section from "./Section";
import type { Position, TimelineItem } from "../content/profile";

export type { Position, TimelineItem } from "../content/profile";

function dateRange(item: {
  start?: string | null;
  end?: string | null;
  isCurrent?: boolean;
}) {
  const start = item.start?.trim();
  const end = item.end?.trim();

  if (start && end) return `${start} – ${end}`;
  if (start && item.isCurrent) return `${start} – Present`;
  if (start) return start;
  if (end) return end;
  if (item.isCurrent) return "Current";
  return undefined;
}

function formatAverage(score: number, scale: number) {
  return `GPA: ${score} / ${scale}`;
}

function PositionDetails({
  position,
  direct = false,
  item,
}: {
  position: Position;
  direct?: boolean;
  item?: TimelineItem;
}) {
  const details = direct ? item : undefined;
  const period = direct && details ? dateRange(details) : dateRange(position);
  const duration = direct ? details?.duration : position.duration;
  const studyStatus = direct ? details?.studyStatus : undefined;
  const gpa = direct ? details?.gpa : undefined;
  const license = direct ? details?.professionalLicense : undefined;
  const technologies = direct ? details?.technologies : position.technologies;
  const links = direct ? details?.links : position.links;
  const bullets = direct ? details?.bullets : position.bullets;

  return (
    <div className="rounded-xl border border-border bg-background/70 p-4">
      <div className="flex flex-wrap items-start justify-between gap-x-4 gap-y-2">
        <h4 className="min-w-0 text-sm font-semibold leading-6 text-foreground">
          {position.role}
        </h4>
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          {position.type ? (
            <span className="rounded-full border border-border bg-surface px-2.5 py-1">
              {position.type}
            </span>
          ) : null}
          {period ? <span>{period}</span> : null}
          {duration ? <span>· {duration}</span> : null}
          {studyStatus ? (
            <span className="rounded-full bg-accent/10 px-2.5 py-1 font-medium text-accent">
              {studyStatus}
            </span>
          ) : null}
        </div>
      </div>

      {gpa ? (
        <p className="mt-2 text-sm text-muted-foreground">
          {formatAverage(gpa.score, gpa.scale)}
        </p>
      ) : null}
      {license ? (
        <p className="mt-1 text-sm text-muted-foreground">
          Professional License: {license}
        </p>
      ) : null}

      {bullets?.length ? (
        <ul className="mt-3 list-disc space-y-1.5 ps-5 text-sm leading-6 text-muted-foreground marker:text-accent">
          {bullets.map((bullet, index) => (
            <li key={`${position.id ?? position.role}-${index}`}>{bullet}</li>
          ))}
        </ul>
      ) : null}

      {technologies?.length ? (
        <ul aria-label="Technologies" className="mt-3 flex flex-wrap gap-2">
          {technologies.map((technology) => (
            <li
              key={technology}
              className="rounded-full border border-border bg-surface px-2.5 py-1 text-xs text-muted-foreground"
            >
              {technology}
            </li>
          ))}
        </ul>
      ) : null}

      {links?.length ? (
        <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-sm">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-accent underline decoration-accent/40 underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
              >
                {link.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

export function TimelineSection({
  title,
  items,
}: {
  title: string;
  items: TimelineItem[];
}) {
  return (
    <Section title={title}>
      <ol className="relative ms-3 space-y-6 border-s border-border ps-6 sm:ms-4 sm:ps-8">
        {items.map((item) => {
          const positions = item.positions?.length
            ? item.positions
            : item.role
              ? [
                  {
                    id: `${item.id ?? item.org}-role`,
                    role: item.role,
                    type: item.type,
                  },
                ]
              : [];
          const period = dateRange(item);

          return (
            <li key={item.id ?? item.org} className="relative min-w-0">
              <span
                aria-hidden="true"
                className="absolute -start-[1.9375rem] top-5 size-3 rounded-full border-2 border-background bg-accent ring-2 ring-accent/20"
              />
              <article className="rounded-2xl border border-border bg-surface p-4 shadow-card sm:p-5">
                <header className="flex min-w-0 items-start gap-3 sm:gap-4">
                  {item.logoSrc ? (
                    <Image
                      src={item.logoSrc}
                      alt=""
                      aria-hidden="true"
                      width={48}
                      height={48}
                      className="size-12 shrink-0 rounded-xl border border-border bg-white p-1.5 object-contain"
                    />
                  ) : null}
                  <div className="min-w-0 flex-1">
                    <h3 className="text-base font-semibold leading-6 text-foreground">
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="underline decoration-border underline-offset-4 hover:decoration-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
                        >
                          {item.org}
                          <span className="sr-only"> (opens in a new tab)</span>
                        </a>
                      ) : (
                        item.org
                      )}
                    </h3>
                    {(period || item.duration || item.location) && (
                      <p className="mt-1 flex flex-wrap gap-x-2 gap-y-1 text-xs leading-5 text-muted-foreground">
                        {period ? <span>{period}</span> : null}
                        {item.duration ? <span>· {item.duration}</span> : null}
                        {item.location ? <span>· {item.location}</span> : null}
                      </p>
                    )}
                  </div>
                </header>

                {item.summary ? (
                  <p className="mt-3 text-sm leading-6 text-muted-foreground">
                    {item.summary}
                  </p>
                ) : null}

                {positions.length ? (
                  <div className="mt-4 space-y-3">
                    {positions.map((position, index) => (
                      <PositionDetails
                        key={position.id ?? `${item.id ?? item.org}-${index}`}
                        position={position}
                        direct={!item.positions?.length}
                        item={item}
                      />
                    ))}
                  </div>
                ) : null}
              </article>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}
