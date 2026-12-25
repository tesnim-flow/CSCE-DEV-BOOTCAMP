
import { Link, useParams } from "react-router-dom";

function PostDetail({ posts }) {
  const { id } = useParams();
  const post = posts.find((item) => String(item.id) === id);

  if (!post) {
    return (
      <main className="container status">
        <h2>Post not found</h2>
        <Link to="/">Back to home</Link>
      </main>
    );
  }

  return (
    <main className="container detail-page">
      <Link to="/" className="back-link">← Back to articles</Link>
      <p className="eyebrow">BLOG ARTICLE</p>
      <h1>{post.title}</h1>
      <div className="article-meta">Published by BlogSpace</div>
      <div className="article-content">
        <p>{post.body}</p>
        {post.author && <p>Written by {post.author}</p>}
      </div>
    </main>
  );
}

export default PostDetail;
