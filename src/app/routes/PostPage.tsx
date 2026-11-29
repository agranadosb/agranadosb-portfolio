import { type MetaFunction, useLocation } from "react-router";
import { getPost, getTranslations, plainText } from "@/api/blog";
import { getProfileContent } from "@/api/profile";
import { PageShell } from "@/app/layout/PageShell";
import { blogPath, postPath } from "@/config/site";
import { Post } from "@/features/post/Post";
import { LANGUAGE_HOME, LANGUAGES, type Language, languageFromPath } from "@/lib/i18n/Language";
import { absoluteUrl, pageMeta, shareImage } from "@/lib/seo/pageMeta";

// routes.ts declares one route per post, at its path, so the last segment is always a post's slug.
function postAt(pathname: string) {
  const language = languageFromPath(pathname);
  const slug = pathname.split("/").filter(Boolean).at(-1) ?? "";
  const post = getPost(language, slug);
  if (!post) throw new Error(`No post at ${pathname}`);

  const translations = getTranslations(post.id);
  const versions: Partial<Record<Language, string>> = Object.fromEntries(
    LANGUAGES.flatMap((version) => {
      const translation = translations[version];
      return translation ? [[version, postPath(version, translation.slug)]] : [];
    }),
  );

  return { language, post, versions };
}

export const meta: MetaFunction = ({ location }) => {
  const { language, post, versions } = postAt(location.pathname);
  const { name, role } = getProfileContent(language).profile;
  const path = postPath(language, post.slug);
  const url = absoluteUrl(path);
  const description = plainText(post.summary);

  return [
    ...pageMeta({
      language,
      path,
      versions,
      title: `${post.title} · ${name}`,
      description,
      type: "article",
      imageAlt: `${name} · ${role}`,
    }),
    { property: "article:published_time", content: post.published },
    {
      "script:ld+json": {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline: post.title,
        description,
        datePublished: post.published,
        inLanguage: language,
        url,
        mainEntityOfPage: url,
        image: shareImage(language),
        author: { "@type": "Person", name, url: absoluteUrl(LANGUAGE_HOME[language]) },
      },
    },
  ];
};

export default function PostPage() {
  const { pathname } = useLocation();
  const { post, versions } = postAt(pathname);
  // A language the post is not written in gets that language's blog.
  const translations = Object.fromEntries(
    LANGUAGES.map((language) => [language, versions[language] ?? blogPath(language)]),
  );

  return (
    <PageShell translations={translations}>
      <main className="page-main">
        <Post post={post} />
      </main>
    </PageShell>
  );
}
