import * as en from "@/api/blog/en";
import * as es from "@/api/blog/es";
import type { Post, Prose } from "@/api/blog/Post";
import { LANGUAGES, type Language } from "@/lib/i18n/Language";

export type { Post, Prose } from "@/api/blog/Post";

const POSTS: Record<Language, Post[]> = {
  es: es.POSTS,
  en: en.POSTS,
};

// Every post written in the language, newest first.
export function getPosts(language: Language): Post[] {
  return POSTS[language].toSorted((a, b) => b.published.localeCompare(a.published));
}

export function getPost(language: Language, slug: string): Post | undefined {
  return POSTS[language].find((post) => post.slug === slug);
}

// The post in every language it is written in.
export function getTranslations(id: string): Partial<Record<Language, Post>> {
  return Object.fromEntries(
    LANGUAGES.flatMap((language) => {
      const post = POSTS[language].find((candidate) => candidate.id === id);
      return post ? [[language, post]] : [];
    }),
  );
}

// The text without its marks, for the places that only take plain text: meta tags, keys.
export function plainText(prose: Prose): string {
  return prose.map((piece) => (typeof piece === "string" ? piece : piece.cite)).join("");
}
