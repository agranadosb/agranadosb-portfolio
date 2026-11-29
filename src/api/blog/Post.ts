// Running text: plain strings, and the titles of works (a book, an article), set in italics.
export type Prose = (string | { cite: string })[];

export interface Post {
  /** The same in every language: it pairs a post with its translations. */
  id: string;
  /** The last segment of the post's address. */
  slug: string;
  title: string;
  /** Publication date, YYYY-MM-DD. */
  published: string;
  /** What the list of posts and search results show: the opening of the post, word for word. */
  summary: Prose;
  body: Prose[];
}
