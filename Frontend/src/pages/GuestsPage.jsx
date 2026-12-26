import { useEffect, useState } from "react";
import DashboardLayout from "../components/layout/DashboardLayout";
import GuestForm, { STATUSES } from "../components/layout/GuestForm";
import RsvpSummary from "../components/layout/RsvpSummary";
import Alert from "../components/ui/Alert";
import { createGuest, deleteGuest, getGuests, updateGuest } from "../api/guests";

export default function GuestsPage() {
  const [guests, setGuests] = useState([]);
  const [filter, setFilter] = useState("All");
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getGuests()
      .then((list) => active && setGuests(list))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  async function save(values) {
    setError("");
    try {
      if (editing) {
        const saved = await updateGuest(editing.id, values);
        setGuests((list) => list.map((g) => (g.id === saved.id ? saved : g)));
        setEditing(null);
      } else {
        const saved = await createGuest(values);
        setGuests((list) => [...list, saved]);
      }
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function remove(guest) {
    if (!window.confirm(`Delete ${guest.name}?`)) return;
    try {
      await deleteGuest(guest.id);
      setGuests((list) => list.filter((g) => g.id !== guest.id));
      if (editing?.id === guest.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  const count = (status) => (status === "All" ? guests.length : guests.filter((g) => g.rsvp === status).length);
  const shown = guests.filter((g) => filter === "All" || g.rsvp === filter);

  return (
    <DashboardLayout title="Guests & RSVP" subtitle="Manage guests and track every invitation.">
      <section>
        {error && <Alert type="error">{error}</Alert>}
        <div className="rsvp-filters">
          {["All", ...STATUSES].map((s) => (
            <button key={s} type="button" aria-pressed={filter === s} onClick={() => setFilter(s)}>
              {s} {count(s)}
            </button>
          ))}
        </div>

        <GuestForm key={editing?.id ?? "new"} editing={editing} onSubmit={save} onCancel={() => setEditing(null)} />

        <div className="guest-columns">
          <div className="panel table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Guest</th><th>Group</th><th>RSVP</th><th>Plus one</th><th className="actions">Actions</th>
                </tr>
              </thead>
              <tbody>
                {shown.map((g) => (
                  <tr key={g.id}>
                    <td>{g.name}</td>
                    <td>{g.group_name}</td>
                    <td><span className={`rsvp rsvp--${g.rsvp.toLowerCase()}`}>{g.rsvp}</span></td>
                    <td>{g.plus_one ? "Yes" : "No"}</td>
                    <td className="actions">
                      <button type="button" className="link-btn" onClick={() => setEditing(g)}>Edit</button>
                      <button type="button" className="link-btn link-btn--danger" onClick={() => remove(g)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {shown.length === 0 && (
                  <tr><td colSpan={5} className="empty">No guests here yet.</td></tr>
                )}
              </tbody>
            </table>
          </div>
          <RsvpSummary guests={guests} statuses={STATUSES} />
        </div>
      </section>
    </DashboardLayout>
  );
}
