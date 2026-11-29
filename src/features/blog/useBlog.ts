import { getPosts } from "@/api/blog";
import { getProfileContent } from "@/api/profile";
import { postPath } from "@/config/site";
import { formatDate } from "@/lib/i18n/formatDate";
import type { Language } from "@/lib/i18n/Language";
import { useLanguage } from "@/lib/i18n/useLanguage";

const STRINGS: Record<Language, { title: string; readPost: string }> = {
  es: {
    title: "Blog",
    readPost: "Leer la entrada",
  },
  en: {
    title: "Blog",
    readPost: "Read the post",
  },
};

export function useBlog() {
  const { language } = useLanguage();

  return {
    author: getProfileContent(language).profile.name,
    posts: getPosts(language).map((post) => ({
      ...post,
      href: postPath(language, post.slug),
      date: formatDate(post.published, language),
    })),
    strings: STRINGS[language],
  };
}
