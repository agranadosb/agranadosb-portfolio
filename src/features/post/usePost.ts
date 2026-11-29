import type { Post } from "@/api/blog";
import { blogPath } from "@/config/site";
import { formatDate } from "@/lib/i18n/formatDate";
import type { Language } from "@/lib/i18n/Language";
import { useLanguage } from "@/lib/i18n/useLanguage";

const STRINGS: Record<Language, { blog: string; allPosts: string }> = {
  es: {
    blog: "Blog",
    allPosts: "Ver todas las entradas",
  },
  en: {
    blog: "Blog",
    allPosts: "See all posts",
  },
};

export function usePost(post: Post) {
  const { language } = useLanguage();

  return {
    date: formatDate(post.published, language),
    blogHref: blogPath(language),
    strings: STRINGS[language],
  };
}
