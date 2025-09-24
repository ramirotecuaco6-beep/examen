import { useState, useEffect } from "react";
import NotaForm  from "./Components/NotaForm";
import NotaList from "./Components/NotaList";

function App() {
  // Estados
  const [notes, setNotes] = useState([]);

  // Cargar notas guardadas en localStorage al inicio
  useEffect(() => {
    const storedNotes = JSON.parse(localStorage.getItem("notes")) || [];
    setNotes(storedNotes);
  }, []);

  // Guardar notas en localStorage 
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Función para agregar una nueva nota
  const addNote = (newNote) => {
    setNotes([...notes, newNote]);
  };

  // Función para eliminar una nota
  const deleteNote = (index) => {
    const updatedNotes = notes.filter((_, i) => i !== index);
    setNotes(updatedNotes);
  };

  return (
    <div className="container">
      <h1>📒 Gestor de Notas</h1>
      {/* Formulario para crear notas */}
      <NotaForm onAddNote={addNote} />
      
      {/* Lista de notas */}
      <NotaList notes={notes} onDeleteNote={deleteNote} />
    </div>
  );
}

export default App;
