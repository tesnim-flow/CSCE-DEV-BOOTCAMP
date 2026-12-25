
import PostCard from "../components/PostCard";

function Home({ posts, loading, error }) {
  return (
    <main className="container">
      <section className="hero">
        <p className="eyebrow">IDEAS · STORIES · INSPIRATION</p>
        <h1>Stories worth <span>sharing.</span></h1>
        <p>Discover fresh ideas, perspectives, and stories from our community.</p>
      </section>

      <section className="posts-section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">OUR COLLECTION</p>
            <h2>Latest articles</h2>
          </div>
          <span>{posts.length} articles</span>
        </div>

        {loading && <p className="status">Loading articles...</p>}
        {error && <p className="status error">{error}</p>}

        {!loading && !error && posts.length === 0 && (
          <p className="status">No articles yet. Be the first to write one!</p>
        )}

        {!loading && !error && (
          <div className="posts-grid">
            {posts.map((post) => (
              <PostCard key={post.id} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}

export default Home;
