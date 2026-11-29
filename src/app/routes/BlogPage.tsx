import type { MetaFunction } from "react-router";
import { getProfileContent } from "@/api/profile";
import { PageShell } from "@/app/layout/PageShell";
import { blogPath } from "@/config/site";
import { Blog } from "@/features/blog/Blog";
import { type Language, languageFromPath } from "@/lib/i18n/Language";
import { pageMeta } from "@/lib/seo/pageMeta";

const VERSIONS: Record<Language, string> = {
  en: blogPath("en"),
  es: blogPath("es"),
};

export const meta: MetaFunction = ({ location }) => {
  const language = languageFromPath(location.pathname);
  const { name, role } = getProfileContent(language).profile;

  return pageMeta({
    language,
    path: VERSIONS[language],
    versions: VERSIONS,
    title: `Blog · ${name}`,
    description: `Blog · ${name} · ${role}`,
    type: "website",
    imageAlt: `${name} · ${role}`,
  });
};

export default function BlogPage() {
  return (
    <PageShell translations={VERSIONS}>
      <main className="page-main">
        <Blog />
      </main>
    </PageShell>
  );
}
