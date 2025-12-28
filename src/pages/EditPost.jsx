import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

function EditPost() {
  const { id } = useParams();

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  useEffect(() => {
    loadPost();
  }, []);

  function loadPost() {
    const fakePosts = [
      {
        id: "1",
        title: "Primeiro Post",
        author: "Professor João",
        content: "Conteúdo completo do primeiro post sobre React."
      },
      {
        id: "2",
        title: "Segundo Post",
        author: "Professora Maria",
        content: "Conteúdo completo do segundo post falando de Hooks."
      }
    ];

    const post = fakePosts.find(p => p.id === id);

    if (post) {
      setTitle(post.title);
      setAuthor(post.author);
      setContent(post.content);
    }
  }

  function handleSubmit(e) {
    e.preventDefault();

    const updatedPost = {
      id,
      title,
      author,
      content
    };

    console.log("Post atualizado:", updatedPost);
    alert("Post atualizado com sucesso !");
  }

  return (
    <div>
      <h1>Editar Post</h1>

      <form onSubmit={handleSubmit}>
        <div>
          <label>Título</label><br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Autor</label><br />
          <input
            type="text"
            value={author}
            onChange={(e) => setAuthor(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Conteúdo</label><br />
          <textarea
            rows="5"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            required
          />
        </div>

        <button type="submit">Salvar Alterações</button>
      </form>
    </div>
  );
}

export default EditPost;
