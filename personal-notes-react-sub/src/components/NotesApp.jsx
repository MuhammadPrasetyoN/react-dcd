import React, { useState } from "react";
import { getInitialData } from "../utils";
import NotesInput from "./NotesInput";
import NotesList from "./NotesList";
import NotesSearch from "./NotesSearch";

function NotesApp() {
  const [notes, setNotes] = useState(getInitialData());
  const [searchKeyword, setSearchKeyword] = useState("");

  const onAddNote = ({ title, body }) => {
    const newNote = {
      id: +new Date(),
      title,
      body,
      archived: false,
      createdAt: new Date().toISOString(),
    };

    setNotes([...notes, newNote]);
  };

  const onDeleteNote = (id) => {
    const filteredNotes = notes.filter((note) => note.id !== id);
    setNotes(filteredNotes);
  };

  const onToggleArchive = (id) => {
    const updatedNotes = notes.map((note) =>
      note.id === id ? { ...note, archived: !note.archived } : note
    );
    setNotes(updatedNotes);
  };

  const onSearchNote = (keyword) => {
    setSearchKeyword(keyword);
  };

  const getFilteredNotes = (archived) => {
    const filteredByArchive = notes.filter(
      (note) => note.archived === archived
    );

    if (searchKeyword === "") {
      return filteredByArchive;
    }

    return filteredByArchive.filter((note) =>
      note.title.toLowerCase().includes(searchKeyword.toLowerCase())
    );
  };

  const activeNotes = getFilteredNotes(false);
  const archivedNotes = getFilteredNotes(true);

  return (
    <div className="note-app">
      <div className="note-app__header">
        <h1>Aplikasi Catatan Pribadi</h1>
      </div>
      <div className="note-app__body">
        <NotesInput onAddNote={onAddNote} />
        <NotesSearch onSearchNote={onSearchNote} />

        <h2>Catatan Aktif</h2>
        <NotesList
          notes={activeNotes}
          onDelete={onDeleteNote}
          onToggleArchive={onToggleArchive}
        />

        <h2>Arsip</h2>
        <NotesList
          notes={archivedNotes}
          onDelete={onDeleteNote}
          onToggleArchive={onToggleArchive}
        />
      </div>
    </div>
  );
}

export default NotesApp;
