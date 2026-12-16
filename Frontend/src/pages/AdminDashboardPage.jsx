import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import TipForm from "../components/admin/TipForm";
import Alert from "../components/ui/Alert";
import { getAdminStats, getTips, createTip, updateTip, deleteTip } from "../services/admin";

// Static numbers until events, templates and inspiration posts have their own API.
const STATIC_STATS = { events: 3, templates: 2, inspiration: 2 };

export default function AdminDashboardPage() {
  const [registeredUsers, setRegisteredUsers] = useState(null);
  const [tips, setTips] = useState([]);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    Promise.all([getAdminStats(), getTips()])
      .then(([stats, list]) => {
        if (!active) return;
        setRegisteredUsers(stats.registered_users);
        setTips(list);
      })
      .catch((err) => active && setError(err.message))
      .finally(() => active && setLoading(false));
    return () => {
      active = false;
    };
  }, []);

  // Create or update, depending on whether a tip is being edited.
  const handleSave = async (values) => {
    setError("");
    try {
      if (editing) {
        const saved = await updateTip(editing.id, values);
        setTips((list) => list.map((t) => (t.id === saved.id ? saved : t)));
        setEditing(null);
      } else {
        const saved = await createTip(values);
        setTips((list) => [...list, saved]);
      }
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const handleDelete = async (tip) => {
    if (!window.confirm(`Delete the tip "${tip.title}"?`)) return;
    setError("");
    try {
      await deleteTip(tip.id);
      setTips((list) => list.filter((t) => t.id !== tip.id));
      if (editing?.id === tip.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <DashboardLayout
      title="Admin Dashboard & Planning Tips"
      subtitle="Platform overview, and publish, update or remove planning tips."
    >
      <section className="stat-grid" aria-label="Platform overview">
        <div className="stat">
          <span>Registered users</span>
          <strong>{registeredUsers ?? "–"}</strong>
        </div>
        <div className="stat">
          <span>Events</span>
          <strong>{STATIC_STATS.events}</strong>
        </div>
        <div className="stat">
          <span>Available templates</span>
          <strong>{STATIC_STATS.templates}</strong>
        </div>
        <div className="stat">
          <span>Inspiration posts</span>
          <strong>{STATIC_STATS.inspiration}</strong>
        </div>
      </section>

      <section>
        <h2>Planning Tips Management</h2>
        {error && <Alert type="error">{error}</Alert>}

        <TipForm
          key={editing ? editing.id : "new"}
          editing={editing}
          onSubmit={handleSave}
          onCancel={() => setEditing(null)}
        />

        <div className="panel table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Tip</th>
                <th className="actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tips.map((t) => (
                <tr key={t.id}>
                  <td>{t.title}</td>
                  <td>{t.tip}</td>
                  <td className="actions">
                    <button type="button" className="link-btn" onClick={() => setEditing(t)}>
                      Edit
                    </button>
                    <button type="button" className="link-btn link-btn--danger" onClick={() => handleDelete(t)}>
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
              {!loading && tips.length === 0 && (
                <tr>
                  <td colSpan={3} className="empty">No planning tips yet. Add the first one above.</td>
                </tr>
              )}
              {loading && (
                <tr>
                  <td colSpan={3} className="empty">Loading tips…</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}
