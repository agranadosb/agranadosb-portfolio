import { Prose } from "@/components/Prose";
import { useBlog } from "@/features/blog/useBlog";
import "@/features/blog/Blog.css";

export function Blog() {
  const { author, posts, strings } = useBlog();

  return (
    <section className="blog" aria-labelledby="blog-title">
      <header className="blog__header">
        <p className="blog__author">{author}</p>
        <h1 id="blog-title" className="blog__title">
          {strings.title}
          <span className="blog__dot">.</span>
        </h1>
      </header>

      <ol className="blog__posts">
        {posts.map((post) => (
          <li key={post.id}>
            <article className="post-card">
              <time className="post-card__date" dateTime={post.published}>
                {post.date}
              </time>
              <h2 className="post-card__title">
                <a href={post.href} className="post-card__link">
                  {post.title}
                </a>
              </h2>
              <p className="post-card__summary">
                <Prose text={post.summary} />
              </p>
              <span className="post-card__cue" aria-hidden="true">
                {strings.readPost} →
              </span>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
}
