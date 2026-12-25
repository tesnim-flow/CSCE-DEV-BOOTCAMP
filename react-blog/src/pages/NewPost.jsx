
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function NewPost({ addPost }) {
  const navigate = useNavigate();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};

    if (title.trim().length < 5) {
      newErrors.title = "Title must contain at least 5 characters.";
    }

    if (author.trim().length < 2) {
      newErrors.author = "Please enter your name.";
    }

    if (body.trim().length < 20) {
      newErrors.body = "Article must contain at least 20 characters.";
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) return;

    addPost({
      id: Date.now(),
      title: title.trim(),
      author: author.trim(),
      body: body.trim(),
    });

    navigate("/");
  }

  return (
    <main className="container form-page">
      <p className="eyebrow">YOUR VOICE MATTERS</p>
      <h1>Write a new story<span>.</span></h1>
      <p>Share your thoughts and ideas with the world.</p>

      <form onSubmit={handleSubmit} className="post-form" noValidate>
        <label htmlFor="title">Article title</label>
        <input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Give your article a title"
        />
        {errors.title && <small className="error">{errors.title}</small>}

        <label htmlFor="author">Your name</label>
        <input
          id="author"
          value={author}
          onChange={(e) => setAuthor(e.target.value)}
          placeholder="Enter your name"
        />
        {errors.author && <small className="error">{errors.author}</small>}

        <label htmlFor="body">Your article</label>
        <textarea
          id="body"
          rows="9"
          value={body}
          onChange={(e) => setBody(e.target.value)}
          placeholder="Start writing your story..."
        />
        {errors.body && <small className="error">{errors.body}</small>}

        <button type="submit" className="submit-button">
          Publish article →
        </button>
      </form>
    </main>
  );
}

export default NewPost;
