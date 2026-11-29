import type { MetaFunction } from "react-router";
import { getProfileContent, type ProfileContent } from "@/api/profile";
import { PageShell } from "@/app/layout/PageShell";
import { Areas } from "@/features/areas/Areas";
import { Contact } from "@/features/contact/Contact";
import { Education } from "@/features/education/Education";
import { Experience } from "@/features/experience/Experience";
import { Methodology } from "@/features/methodology/Methodology";
import { ProfileIntroduction } from "@/features/profile/ProfileIntroduction";
import { Stack } from "@/features/stack/Stack";
import { LANGUAGE_HOME, languageFromPath } from "@/lib/i18n/Language";
import { absoluteUrl, pageMeta } from "@/lib/seo/pageMeta";

export const meta: MetaFunction = ({ location }) => {
  const language = languageFromPath(location.pathname);
  const content = getProfileContent(language);
  const path = LANGUAGE_HOME[language];

  return [
    ...pageMeta({
      language,
      path,
      versions: LANGUAGE_HOME,
      ...content.meta,
      type: "website",
      imageAlt: `${content.profile.name} · ${content.profile.role}`,
    }),
    { "script:ld+json": person(content, absoluteUrl(path)) },
  ];
};

function person({ profile, experience, education, stack }: ProfileContent, url: string) {
  const employer = experience.organizations.find((organization) =>
    organization.roles.some((role) => role.current),
  );
  const currentRole = employer?.roles.find((role) => role.current);

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    url,
    jobTitle: currentRole?.title,
    worksFor: employer && { "@type": "Organization", name: employer.name },
    address: {
      "@type": "PostalAddress",
      addressLocality: profile.address.locality,
      addressCountry: profile.address.countryCode,
    },
    alumniOf: { "@type": "CollegeOrUniversity", name: education.institution },
    knowsAbout: stack.map((row) => row.capability),
    sameAs: [profile.linkedin, profile.github],
  };
}

export default function HomePage() {
  return (
    <PageShell>
      <main className="page-main">
        <ProfileIntroduction />
        <Methodology>
          <Areas />
          <Stack />
        </Methodology>
        <Experience />
        <Education />
        <Contact />
      </main>
    </PageShell>
  );
}
