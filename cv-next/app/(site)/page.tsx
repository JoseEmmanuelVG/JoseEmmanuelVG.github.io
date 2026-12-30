import PortfolioCard from "../../components/PortfolioCard";
import { ProfessionalHero } from "../../components/home/ProfessionalHero";
import { ProfessionalHighlights } from "../../components/home/ProfessionalHighlights";
import Section from "../../components/Section";
import SocialLink from "../../components/SocialLink";
import JsonLd from "../../components/JsonLd";
import { TimelineSection } from "../../components/Timeline";
import {
  education,
  experience,
  professionalProfile,
  socialLinks,
} from "../../content/profile";
import type { AcademicAverage } from "../../content/profile";
import { publicationCount } from "../../content/publications";
import { getProfilePageStructuredData } from "../../lib/structured-data";
import {
  createPageMetadata,
  resolveOptionalPublicImage,
} from "../../lib/seo";

export const metadata = createPageMetadata({
  title: professionalProfile.portfolioLabel,
  description: professionalProfile.professionalDescription,
  pathname: "/",
});

function getMastersGpa(): AcademicAverage {
  const mastersGpa = education.find(
    (item) => item.id === "masters-applied-ai",
  )?.gpa;
  if (!mastersGpa) {
    throw new Error("Master's GPA is missing from the education profile.");
  }
  return mastersGpa;
}

const mastersGpa = getMastersGpa();

function getOptionalPortrait() {
  const image = resolveOptionalPublicImage(
    professionalProfile.imageSrc,
    `${professionalProfile.name} portrait`,
  );
  return image ? professionalProfile.imageSrc : undefined;
}

const socialProfiles = Object.values(socialLinks);
const professionalSocialProfiles = socialProfiles.filter(
  (profile) =>
    !profile.pending &&
    (profile.section === "professional" || profile.section === "both"),
);
const contactSocialProfiles = socialProfiles.filter(
  (profile) => !profile.pending && profile.section === "contact",
);

const workCards = [
  {
    title: "Projects",
    description:
      "Selected work across applied AI, automation, robotics, cloud architecture, and academic research.",
    href: "/projects",
    icon: "projects" as const,
  },
  {
    title: "Professional Credentials",
    description:
      "Professional training and credentials in automation and agent development.",
    href: "/automation",
    icon: "credentials" as const,
  },
  {
    title: "Scientific Publications",
    description:
      "Research outputs on synthetic EEG signal generation and related work.",
    href: "/publications",
    icon: "publications" as const,
  },
  {
    title: "Bonzopedia",
    description:
      "Humanistic essays on ethics, society, communication, physics, mathematics, and organizational studies.",
    href: "https://bonzopedia.com",
    icon: "blog" as const,
  },
];

export default function Home() {
  return (
    <div className="space-y-12">
      <ProfessionalHero
        profile={professionalProfile}
        socialProfiles={professionalSocialProfiles}
        imageSrc={getOptionalPortrait()}
      />

      <ProfessionalHighlights
        mastersGpa={mastersGpa}
        publicationCount={publicationCount}
        learningPlatforms={professionalProfile.multicloudLearning}
      />

      <TimelineSection title="Professional Experience" items={experience} />
      <TimelineSection title="Education" items={education} />

      <Section title="Explore My Work">
        <div className="grid gap-4 sm:grid-cols-2">
          {workCards.map((card) => (
            <PortfolioCard key={card.href} {...card} />
          ))}
        </div>
      </Section>

      <section
        id="contact"
        aria-labelledby="contact-title"
        className="scroll-mt-24 rounded-2xl border border-border bg-surface p-6 shadow-card sm:p-8"
      >
        <h2
          id="contact-title"
          className="text-section-heading font-semibold text-foreground"
        >
          Contact
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-muted-foreground">
          {professionalProfile.contactDescription}
        </p>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {contactSocialProfiles.map((socialProfile) => (
            <SocialLink
              key={socialProfile.id}
              href={socialProfile.href}
              label={socialProfile.label}
              sub={socialProfile.sub}
              icon={socialProfile.icon}
            />
          ))}
        </div>
      </section>
      <JsonLd data={getProfilePageStructuredData()} />
    </div>
  );
}
