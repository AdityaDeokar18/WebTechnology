import React, { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchPosts = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "https://jsonplaceholder.typicode.com/posts"
      );

      setPosts(response.data.slice(0, 10));
    } catch (err) {
      setError("Failed to fetch data. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, []);

  return (
    <div className="container">
      <h1>React API Integration using Axios</h1>

      {loading && <h3 className="loading">Loading data...</h3>}

      {error && (
        <div className="error">
          <p>{error}</p>
          <button onClick={fetchPosts}>Retry</button>
        </div>
      )}

      {!loading && !error && (
        <div className="posts">
          {posts.map((post) => (
            <div className="post-card" key={post.id}>
              <h3>{post.id}. {post.title}</h3>
              <p>{post.body}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;