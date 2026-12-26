import { useState } from "react";

export default function Moodboard({ items, onRename, onRemove }) {
  const [editing, setEditing] = useState(null);
  const [title, setTitle] = useState("");

  async function submit(e) {
    e.preventDefault();
    if (await onRename(editing, title)) setEditing(null);
  }

  return (
    <section className="box moodboard">
      <div className="block-head">
        <h2>Moodboard</h2>
        {/* The browser's print window has a "Save as PDF" option. */}
        <button type="button" className="file-button" onClick={() => window.print()} disabled={items.length === 0}>
          Save as PDF
        </button>
      </div>
      <ul>
        {items.map((v) => (
          <li key={v.id}>
            {editing === v.id ? (
              <form className="rename" onSubmit={submit}>
                <input aria-label="Idea title" value={title} onChange={(e) => setTitle(e.target.value)} required minLength={2} maxLength={100} />
                <button type="submit" className="link-btn">Save</button>
                <button type="button" className="link-btn" onClick={() => setEditing(null)}>Cancel</button>
              </form>
            ) : (
              <>
                <span>{v.title} - {v.event_type}, {v.colours}</span>
                <span className="row-actions">
                  <button type="button" className="link-btn" onClick={() => { setEditing(v.id); setTitle(v.title); }}>Edit</button>
                  <button type="button" className="link-btn link-btn--danger" onClick={() => onRemove(v.id)}>Remove</button>
                </span>
              </>
            )}
          </li>
        ))}
      </ul>
      <p className="block-note">{items.length === 0 ? "Nothing saved yet." : "Nothing else saved yet."}</p>
    </section>
  );
}
