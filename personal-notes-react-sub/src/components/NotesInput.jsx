import React, { useState } from "react";

function NotesInput({ onAddNote }) {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const maxTitleLength = 50;

  const onTitleChange = (event) => {
    const newTitle = event.target.value;
    if (newTitle.length <= maxTitleLength) {
      setTitle(newTitle);
    }
  };

  const onBodyChange = (event) => {
    setBody(event.target.value);
  };

  const onSubmit = (event) => {
    event.preventDefault();

    if (title.trim() === "" || body.trim() === "") {
      alert("Judul dan isi catatan tidak boleh kosong!");
      return;
    }

    onAddNote({ title, body });
    setTitle("");
    setBody("");
  };

  const remainingChars = maxTitleLength - title.length;

  return (
    <div className="note-input">
      <h2>Buat catatan</h2>
      <form onSubmit={onSubmit}>
        <p className="note-input__title__char-limit">
          Sisa karakter: {remainingChars}
        </p>
        <input
          className="note-input__title"
          type="text"
          placeholder="Ini adalah judul ..."
          value={title}
          onChange={onTitleChange}
        />
        <textarea
          className="note-input__body"
          placeholder="Tuliskan catatanmu di sini ..."
          value={body}
          onChange={onBodyChange}
        />
        <button type="submit">Buat</button>
      </form>
    </div>
  );
}

export default NotesInput;
