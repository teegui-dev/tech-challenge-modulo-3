import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Admin() {
  const navigate = useNavigate();

  const [posts, setPosts] = useState([
    {
      id: "1",
      title: "Primeiro Post",
      author: "Professor João"
    },
    {
      id: "2",
      title: "Segundo Post",
      author: "Professora Maria"
    }
  ]);

  function handleDelete(id) {
    const confirmDelete = window.confirm("Deseja realmente excluir este post?");

    if (!confirmDelete) return;

    const updatedPosts = posts.filter(post => post.id !== id);
    setPosts(updatedPosts);

    alert("Post excluído com sucesso!");
  }

  function handleEdit(id) {
    navigate(`/edit/${id}`);
  }

  return (
    <div>
      <h1>Área Administrativa</h1>

      {posts.length === 0 && <p>Nenhum post cadastrado.</p>}

      {posts.map(post => (
        <div key={post.id} style={{ marginBottom: "10px" }}>
          <p>
            <strong>{post.title}</strong> — {post.author}
          </p>

          <button onClick={() => handleEdit(post.id)}>
            Editar
          </button>

          <button onClick={() => handleDelete(post.id)} style={{ marginLeft: "10px" }}>
            Excluir
          </button>
        </div>
      ))}
    </div>
  );
}

export default Admin;
