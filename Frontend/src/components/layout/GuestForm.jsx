import { useState } from "react";

export const STATUSES = ["Confirmed", "Invited", "Pending", "Declined"];
const EMPTY = { name: "", email: "", group_name: "", rsvp: "Invited", plus_one: "No" };

export default function GuestForm({ editing, onSubmit, onCancel }) {
  const [values, setValues] = useState(
    editing ? { ...editing, plus_one: editing.plus_one ? "Yes" : "No" } : EMPTY
  );
  const [saving, setSaving] = useState(false);
  const change = (e) => setValues({ ...values, [e.target.name]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSubmit({ ...values, plus_one: values.plus_one === "Yes" });
    setSaving(false);
    if (saved && !editing) setValues(EMPTY);
  }

  const field = (name, label, props) => (
    <div className="form-field">
      <label htmlFor={`guest-${name}`}>{label}</label>
      <input id={`guest-${name}`} name={name} value={values[name]} onChange={change} required {...props} />
    </div>
  );
  const select = (name, label, options) => (
    <div className="form-field">
      <label htmlFor={`guest-${name}`}>{label}</label>
      <select id={`guest-${name}`} name={name} value={values[name]} onChange={change}>
        {options.map((o) => <option key={o}>{o}</option>)}
      </select>
    </div>
  );

  return (
    <form className="panel" onSubmit={handleSubmit}>
      <div className="form-grid" style={{ "--cols": 5 }}>
        {field("name", "Guest name", { minLength: 2 })}
        {field("email", "Email", { type: "email" })}
        {field("group_name", "Group", { minLength: 2 })}
        {select("rsvp", "RSVP status", STATUSES)}
        {select("plus_one", "Plus one", ["No", "Yes"])}
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-add" disabled={saving}>{editing ? "Save" : "Add"}</button>
        {editing && <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>}
      </div>
    </form>
  );
}
