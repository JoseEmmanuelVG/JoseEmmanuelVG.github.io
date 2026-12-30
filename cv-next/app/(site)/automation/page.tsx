import Link from "next/link";
import Card from "../../../components/Card";
import { CredentialFilters } from "../../../components/credentials/CredentialFilters";
import Section from "../../../components/Section";
import { getCredentials } from "../../../lib/credentials";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = createPageMetadata({
  title: "Professional Credentials",
  description:
    "A catalog of professional certifications, badges, and technical learning across AI, cloud computing, automation, and data science.",
  pathname: "/automation",
});

export default function CredentialsPage() {
  const credentials = getCredentials();
  const providerCount = new Set(
    credentials.map((credential) => credential.provider),
  ).size;
  const domainCount = new Set(
    credentials.flatMap((credential) => credential.domains),
  ).size;

  return (
    <div className="space-y-10">
      <header className="space-y-3">
        <p className="text-sm font-semibold uppercase tracking-[0.14em] text-accent">
          Learning & credentials
        </p>
        <h1 className="text-page-title font-bold tracking-tight text-foreground">
          Professional Credentials
        </h1>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground sm:text-base">
          A catalog of certifications, professional badges, course certificates,
          and technical training across AI, cloud computing, automation, data
          science, and professional development. Issuers and providers are
          identified separately; a credential ID alone does not indicate
          independent verification.
        </p>
        <p className="max-w-3xl text-sm leading-6 text-muted-foreground">
          Hands-on experience designing RPA and agentic automation solutions
          using Microsoft Copilot Studio, Automation Anywhere, and Microsoft
          Power Automate — covering opportunity assessment, governance-ready
          design, KPIs, and enterprise delivery.
        </p>
      </header>

      <section
        aria-label="Credential catalog statistics"
        className="grid gap-4 sm:grid-cols-3"
      >
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Cataloged credentials
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {credentials.length}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Providers
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {providerCount}
          </p>
        </Card>
        <Card>
          <p className="text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">
            Domains
          </p>
          <p className="mt-2 text-3xl font-bold tracking-tight text-foreground">
            {domainCount}
          </p>
        </Card>
      </section>

      <CredentialFilters credentials={credentials} />

      <Section title="In Progress">
        <Card>
          <ul className="list-disc space-y-2 ps-5 text-sm leading-6 text-muted-foreground marker:text-accent">
            <li>
              Publishing demos of Copilot Studio agents integrated with RPA
              workflows (human-in-the-loop, escalation, governance).
            </li>
            <li>
              Reusable agent patterns: intake → reasoning → RPA execution →
              validation → reporting.
            </li>
          </ul>
        </Card>
      </Section>

      <footer className="rounded-2xl border border-border bg-surface p-5 shadow-card">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-muted-foreground">
            Interested in RPA, Copilot Studio, or agentic automation
            collaborations?
          </p>
          <Link
            href="/#contact"
            className="inline-flex min-h-11 items-center rounded-lg border border-border px-4 py-2 text-sm font-semibold text-foreground hover:bg-muted-surface focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus-ring"
          >
            Contact →
          </Link>
        </div>
      </footer>
    </div>
  );
}
