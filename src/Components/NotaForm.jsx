import { useState } from "react";

function NotaForm({ onAddNote }) {
  // Estados para los inputs
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  // Manejar envío del formulario
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validación: no permitir vacíos
    if (!title.trim() || !content.trim()) {
      alert("Todos los campos son obligatorios");
      return;
    }

    // Crear objeto nota
    const newNote = {
      title,
      content,
      status: "Pendiente", // Status por defecto
    };

    // Enviar nota al componente padre
    onAddNote(newNote);

    // Limpiar formulario
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit} className="note-form">
      <input
        type="text"
        placeholder="Título de la nota"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      <textarea
        placeholder="Contenido de la nota"
        value={content}
        onChange={(e) => setContent(e.target.value)}
        required
      ></textarea>
      <button type="submit">Agregar Nota</button>
    </form>
  );
}

export default NotaForm;

