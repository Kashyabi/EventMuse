import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import Alert from "../components/ui/Alert";
import { createCategory, deleteCategory, getCategories, updateCategory } from "../api/categories";

export default function CategoriesPage() {
  const [categories, setCategories] = useState([]);
  const [name, setName] = useState("");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getCategories()
      .then((list) => active && setCategories(list))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  function reset() {
    setEditing(null);
    setName("");
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      if (editing) {
        const saved = await updateCategory(editing.id, name);
        setCategories((list) => list.map((c) => (c.id === saved.id ? saved : c)));
      } else {
        const saved = await createCategory(name);
        setCategories((list) => [...list, saved]);
      }
      reset();
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(category) {
    if (!window.confirm(`Delete the category "${category.name}"?`)) return;
    try {
      await deleteCategory(category.id);
      setCategories((list) => list.filter((c) => c.id !== category.id));
      if (editing?.id === category.id) reset();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <DashboardLayout title="Category Management" subtitle="Add, edit or remove shared event categories.">
      <section>
        {error && <Alert type="error">{error}</Alert>}
        <form className="panel" onSubmit={handleSubmit}>
          <div className="form-field">
            <label htmlFor="category-name">Category name</label>
            <input id="category-name" value={name} onChange={(e) => setName(e.target.value)} required minLength={2} maxLength={50} />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-add">{editing ? "Save" : "Add"}</button>
            {editing && <button type="button" className="btn-cancel" onClick={reset}>Cancel</button>}
          </div>
        </form>

        <div className="panel table-wrap">
          <table className="data-table">
            <thead>
              <tr><th>Category</th><th className="actions">Actions</th></tr>
            </thead>
            <tbody>
              {categories.map((c) => (
                <tr key={c.id}>
                  <td>{c.name}</td>
                  <td className="actions">
                    <button type="button" className="link-btn" onClick={() => { setEditing(c); setName(c.name); }}>Edit</button>
                    <button type="button" className="link-btn link-btn--danger" onClick={() => remove(c)}>Delete</button>
                  </td>
                </tr>
              ))}
              {categories.length === 0 && <tr><td colSpan={2} className="empty">No categories yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}
