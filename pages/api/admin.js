import { useState } from "react";

export default function Admin() {
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    await fetch("/api/tiles", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ title, url })
    });
    setTitle("");
    setUrl("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input value={title} onChange={e => setTitle(e.target.value)} placeholder="Tytuł" />
      <input value={url} onChange={e => setUrl(e.target.value)} placeholder="URL" />
      <button type="submit">Dodaj kafelek</button>
    </form>
  );
}
