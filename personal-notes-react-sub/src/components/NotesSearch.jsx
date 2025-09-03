import React from "react";

function NotesSearch({ onSearchNote }) {
  const onSearchHandler = (event) => {
    onSearchNote(event.target.value);
  };

  return (
    <div className="note-search">
      <input
        type="text"
        placeholder="Cari catatan ..."
        onChange={onSearchHandler}
      />
    </div>
  );
}

export default NotesSearch;
