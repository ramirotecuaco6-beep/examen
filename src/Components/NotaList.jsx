function NotaList({ notes, onDeleteNote }) {
  return (
    <div className="note-list">
      {notes.length === 0 ? (
        <p>No hay notas aún.</p>
      ) : (
        notes.map((note, index) => (
          <div key={index} className="note-card">
            <h3>{note.title}</h3>
            <p>{note.content}</p>
            <span className="status">{note.status}</span>
            <button onClick={() => onDeleteNote(index)}>Eliminar</button>
          </div>
        ))
      )}
    </div>
  );
}

export default NotaList;
