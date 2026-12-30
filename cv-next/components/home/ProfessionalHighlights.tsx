import Card from "../Card";
import type { AcademicAverage } from "../../content/profile";

type ProfessionalHighlightsProps = {
  mastersGpa: AcademicAverage;
  publicationCount: number;
  learningPlatforms: string[];
};

export function ProfessionalHighlights({
  mastersGpa,
  publicationCount,
  learningPlatforms,
}: ProfessionalHighlightsProps) {
  return (
    <section aria-label="Professional and academic highlights">
      <div className="grid gap-4 md:grid-cols-3">
        <Card className="h-full">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Master&apos;s GPA
          </p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            {mastersGpa.score} / {mastersGpa.scale}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">In-progress degree</p>
        </Card>

        <Card className="h-full">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Academic Research
          </p>
          <p className="mt-3 text-2xl font-bold tracking-tight text-foreground">
            {publicationCount}{" "}
            {publicationCount === 1 ? "publication" : "publications"}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Conference and journal work
          </p>
        </Card>

        <Card className="h-full">
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Multicloud Learning
          </p>
          <p className="mt-3 text-lg font-semibold leading-7 text-foreground">
            {learningPlatforms.join(", ")}
          </p>
          <p className="mt-1 text-sm text-muted-foreground">
            Learning and platform familiarity
          </p>
        </Card>
      </div>
    </section>
  );
}
