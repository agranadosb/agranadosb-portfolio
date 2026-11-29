import { type Post as BlogPost, plainText } from "@/api/blog";
import { Prose } from "@/components/Prose";
import { usePost } from "@/features/post/usePost";
import "@/features/post/Post.css";

export function Post({ post }: { post: BlogPost }) {
  const { date, blogHref, strings } = usePost(post);

  return (
    <article className="post" aria-labelledby="post-title">
      <header className="post__header">
        <div className="post__badge">
          <a href={blogHref} className="post__back">
            <span aria-hidden="true">←</span> {strings.blog}
          </a>
          <time className="post__date" dateTime={post.published}>
            {date}
          </time>
        </div>
        <h1 id="post-title" className="post__title">
          {post.title}
        </h1>
      </header>

      <div className="post__body">
        {post.body.map((paragraph) => (
          <p key={plainText(paragraph)}>
            <Prose text={paragraph} />
          </p>
        ))}
      </div>

      <footer className="post__footer">
        <a href={blogHref} className="post__all">
          <span aria-hidden="true">←</span> {strings.allPosts}
        </a>
      </footer>
    </article>
  );
}
