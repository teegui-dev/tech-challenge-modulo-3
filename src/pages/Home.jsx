import { useEffect, useState } from "react";
import { api } from "../services/api";

function Home() {
  const [posts, setPosts] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    loadPosts();
  }, []);

  async function loadPosts() {
  const fakePosts = [
    {
      id: 1,
      title: "Primeiro Post",
      author: "Professor João",
      description: "Introdução ao React"
    },
    {
      id: 2,
      title: "Segundo Post",
      author: "Professora Maria",
      description: "Hooks na prática"
    }
  ];

  setPosts(fakePosts);
}

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div>
      <h1>Lista de Posts</h1>

      <input
        type="text"
        placeholder="Buscar post..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {filteredPosts.map(post => (
        <div key={post.id}>
          <h3>{post.title}</h3>
          <p><strong>Autor:</strong> {post.author}</p>
          <p>{post.description}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default Home;
