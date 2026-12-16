import { useState } from "react";
import { validateTip } from "../../utils/validators";

const EMPTY = { title: "", tip: "" };

// Add form. Becomes the edit form when `editing` is set (the parent remounts it with a key).
export default function TipForm({ editing, onSubmit, onCancel }) {
  const [values, setValues] = useState(editing ? { title: editing.title, tip: editing.tip } : EMPTY);
  const [errors, setErrors] = useState({});
  const [saving, setSaving] = useState(false);

  const change = (field) => (e) => setValues((v) => ({ ...v, [field]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    const found = validateTip(values);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    try {
      setSaving(true);
      await onSubmit(values);
      if (!editing) setValues(EMPTY);
    } finally {
      setSaving(false);
    }
  };

  return (
    <form className="panel" onSubmit={handleSubmit} noValidate>
      <div className="form-grid" style={{ "--cols": 2 }}>
        <div className="form-field">
          <label htmlFor="tip-title">Title</label>
          <input id="tip-title" value={values.title} onChange={change("title")} aria-invalid={!!errors.title} />
          {errors.title && <span className="field-error">{errors.title}</span>}
        </div>
        <div className="form-field">
          <label htmlFor="tip-text">Tip</label>
          <input id="tip-text" value={values.tip} onChange={change("tip")} aria-invalid={!!errors.tip} />
          {errors.tip && <span className="field-error">{errors.tip}</span>}
        </div>
      </div>
      <div className="form-actions">
        <button type="submit" className="btn-add" disabled={saving}>
          {editing ? "Save" : "Add"}
        </button>
        {editing && (
          <button type="button" className="btn-cancel" onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
