import Link from "next/link";
import { createPageMetadata } from "../../../lib/seo";

export const metadata = createPageMetadata({
  title: "Professional Credentials",
  description:
    "This legacy route is no longer current. Visit the Professional Credentials page.",
  pathname: "/rpa",
  canonicalPathname: "/automation",
  robots: { index: false, follow: true },
});

export default function LegacyRpaPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-page-title font-bold tracking-tight">RPA & Automation</h1>
      <p className="text-sm text-slate-700">
        This legacy route is no longer current. Visit the Professional
        Credentials page for automation experience and credentials.
      </p>
      <Link
        href="/automation"
        className="inline-block text-sm underline underline-offset-4"
      >
        Go to Professional Credentials →
      </Link>
    </section>
  );
}
