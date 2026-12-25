
import { Link } from "react-router-dom";

function PostCard({ post }) {
  return (
    <article className="post-card">
      <div className="post-category">BLOG ARTICLE</div>
      <h2>{post.title}</h2>
      <p>{post.body.slice(0, 130)}...</p>
      <Link to={`/posts/${post.id}`} className="read-more">
        Read article →
      </Link>
    </article>
  );
}

export default PostCard;
