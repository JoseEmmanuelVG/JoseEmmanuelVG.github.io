import Image from "next/image";
import Link from "next/link";
import type { Profile, SocialProfile } from "../../content/profile";
import SocialLink from "../SocialLink";

type ProfessionalHeroProps = {
  profile: Profile;
  socialProfiles: SocialProfile[];
  imageSrc?: string;
};

export function ProfessionalHero({
  profile,
  socialProfiles,
  imageSrc,
}: ProfessionalHeroProps) {
  return (
    <section aria-labelledby="home-title" className="space-y-4">
      <div className="overflow-hidden rounded-3xl bg-foreground text-background shadow-lg">
        <div
          className={`grid items-center gap-8 p-6 sm:p-8 lg:p-10 ${
            imageSrc ? "lg:grid-cols-[minmax(0,1fr)_16rem]" : ""
          }`}
        >
          <div className="min-w-0">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-slate-300 sm:text-sm">
              {profile.portfolioLabel}
            </p>
            <h1
              id="home-title"
              className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
            >
              {profile.name}
            </h1>
            <p className="mt-5 text-lg font-semibold leading-7 text-white sm:text-xl">
              {profile.currentRole} at {profile.currentCompany}
            </p>
            <p className="mt-1 text-sm leading-6 text-slate-300 sm:text-base">
              {profile.academicLabel}
              <span aria-hidden="true"> · </span>
              {profile.engineeringLabel}
            </p>

            <div className="mt-6">
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-300">
                Focus areas
              </h2>
              <ul className="mt-3 flex flex-wrap gap-2">
                {profile.specializations.map((specialization) => (
                  <li
                    key={specialization}
                    className="rounded-full border border-white/20 bg-white/5 px-3 py-1.5 text-xs font-medium text-slate-100 sm:text-sm"
                  >
                    {specialization}
                  </li>
                ))}
              </ul>
            </div>

            <nav aria-label="Featured pages" className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/projects"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-accent px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Projects
              </Link>
              <Link
                href="/publications"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Publications
              </Link>
              <Link
                href="/#contact"
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/30 px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                Contact
              </Link>
            </nav>
          </div>

          {imageSrc ? (
            <div className="mx-auto w-full max-w-64">
              <Image
                src={imageSrc}
                alt={`Portrait of ${profile.name}`}
                width={512}
                height={640}
                sizes="(max-width: 1023px) 100vw, 256px"
                priority
                className="aspect-[4/5] w-full rounded-2xl border border-white/15 object-cover"
              />
            </div>
          ) : null}
        </div>
      </div>

      <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
        {socialProfiles.map((socialProfile) => (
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
  );
}
