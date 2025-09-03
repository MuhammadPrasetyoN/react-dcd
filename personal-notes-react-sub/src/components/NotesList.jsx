import React from "react";
import NoteItem from "./NoteItem";

function NotesList({ notes, onDelete, onToggleArchive }) {
  if (notes.length === 0) {
    return (
      <div className="notes-list">
        <p className="notes-list__empty-message">Tidak ada catatan</p>
      </div>
    );
  }

  return (
    <div className="notes-list">
      {notes.map((note) => (
        <NoteItem
          key={note.id}
          id={note.id}
          title={note.title}
          body={note.body}
          createdAt={note.createdAt}
          archived={note.archived}
          onDelete={onDelete}
          onToggleArchive={onToggleArchive}
        />
      ))}
    </div>
  );
}

export default NotesList;
