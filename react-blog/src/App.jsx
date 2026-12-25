
import { useEffect, useState } from "react";
import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import PostDetail from "./pages/PostDetail";
import NewPost from "./pages/NewPost";
import About from "./pages/About";
import NotFound from "./pages/NotFound";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts?_limit=12")
      .then((response) => {
        if (!response.ok) throw new Error("Failed to load posts");
        return response.json();
      })
      .then((data) => setPosts(data))
      .catch(() => setError("Unable to load posts. Please refresh."))
      .finally(() => setLoading(false));
  }, []);

  function addPost(post) {
    setPosts((previousPosts) => [post, ...previousPosts]);
  }

  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={
            <Home
              posts={posts}
              loading={loading}
              error={error}
            />
          }
        />

        <Route
          path="/posts/:id"
          element={<PostDetail posts={posts} />}
        />

        <Route
          path="/new"
          element={<NewPost addPost={addPost} />}
        />

        <Route path="/about" element={<About />} />
        <Route path="*" element={<NotFound />} />
      </Routes>

      <footer className="footer">
        © 2026 BlogSpace. Made with creativity.
      </footer>
    </BrowserRouter>
  );
}

export default App;
