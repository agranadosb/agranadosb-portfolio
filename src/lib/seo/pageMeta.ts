import type { MetaDescriptor } from "react-router";
import { SITE_URL } from "@/config/site";
import { DEFAULT_LANGUAGE, LANGUAGES, type Language } from "@/lib/i18n/Language";

const LOCALE: Record<Language, string> = { en: "en_US", es: "es_ES" };
// The image shown when a page is shared, rendered from the profile copy by e2e/og-image.spec.ts.
const SHARE_IMAGE: Record<Language, string> = { en: "og.png", es: "og-es.png" };

export const absoluteUrl = (path: string) => new URL(path, SITE_URL).href;

export const shareImage = (language: Language) => absoluteUrl(SHARE_IMAGE[language]);

interface Page {
  language: Language;
  /** Where this page lives. */
  path: string;
  /** Where each language version lives, this one included. */
  versions: Partial<Record<Language, string>>;
  title: string;
  description: string;
  type: "website" | "article";
  imageAlt: string;
}

// The title, description, canonical address, language versions and sharing card of a page.
export function pageMeta(page: Page): MetaDescriptor[] {
  const { language, title, description, imageAlt } = page;
  const url = absoluteUrl(page.path);
  const image = shareImage(language);
  const versions = LANGUAGES.flatMap((version) => {
    const path = page.versions[version];
    return path ? [{ language: version, url: absoluteUrl(path) }] : [];
  });
  const defaultVersion = versions.find((version) => version.language === DEFAULT_LANGUAGE);

  return [
    { title },
    { name: "description", content: description },
    { tagName: "link", rel: "canonical", href: url },
    ...versions.map((version) => ({
      tagName: "link",
      rel: "alternate",
      hrefLang: version.language,
      href: version.url,
    })),
    ...(defaultVersion
      ? [{ tagName: "link", rel: "alternate", hrefLang: "x-default", href: defaultVersion.url }]
      : []),
    { property: "og:type", content: page.type },
    { property: "og:url", content: url },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:locale", content: LOCALE[language] },
    ...versions
      .filter((version) => version.language !== language)
      .map((version) => ({ property: "og:locale:alternate", content: LOCALE[version.language] })),
    { property: "og:image", content: image },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    { property: "og:image:alt", content: imageAlt },
    { name: "twitter:card", content: "summary_large_image" },
    { name: "twitter:title", content: title },
    { name: "twitter:description", content: description },
    { name: "twitter:image", content: image },
    { name: "twitter:image:alt", content: imageAlt },
  ];
}
