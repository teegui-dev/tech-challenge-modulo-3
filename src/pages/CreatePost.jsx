import { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [content, setContent] = useState("");

  function handleSubmit(e) {
    e.preventDefault();

    const newPost = {
      title,
      author,
      content,
    };

    console.log("Post criado:", newPost);

    alert("Post criado com sucesso!");

    setTitle("");
    setAuthor("");
    setContent("");
  }

  return (
    <div>
      <h1>Criar Post</h1>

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

        <button type="submit">Salvar Post</button>
      </form>
    </div>
  );
}

export default CreatePost;
