import type { Metadata } from "next";
import Link from "next/link";
import "../globals.css";
import Footer from "../../components/Footer";
import JsonLd from "../../components/JsonLd";
import Navbar from "../../components/Navbar";
import { getIdentityStructuredData } from "../../lib/structured-data";
import { getSiteMetadata } from "../../lib/seo";

export const metadata: Metadata = getSiteMetadata();

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-foreground antialiased">
        <Link href="#main-content" className="skip-link">
          Skip to main content
        </Link>
        <Navbar />
        <main
          id="main-content"
          tabIndex={-1}
          className="mx-auto w-full max-w-6xl space-y-12 px-4 py-8 text-body sm:px-6 sm:py-10 lg:px-8 lg:py-12"
        >
          {children}
        </main>
        <Footer />
        <JsonLd data={getIdentityStructuredData()} />
      </body>
    </html>
  );
}
