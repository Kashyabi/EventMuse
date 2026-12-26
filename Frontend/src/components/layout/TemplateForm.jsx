import { useState } from "react";

const FIELDS = [
  ["name", "Template name", "e.g., Classic Birthday", 100],
  ["occasion", "Occasion", "e.g., Birthday", 50],
  ["description", "Description", "e.g., Balloons, cake, 20 guests", 300],
];

export default function TemplateForm({ editing, onSubmit, onCancel, onRemovePdf }) {
  const [values, setValues] = useState({
    name: editing?.name ?? "",
    occasion: editing?.occasion ?? "",
    description: editing?.description ?? "",
  });
  const [file, setFile] = useState(null);
  const [problem, setProblem] = useState("");
  const [saving, setSaving] = useState(false);

  function choose(e) {
    const chosen = e.target.files[0] ?? null;
    let message = "";
    if (chosen && chosen.type !== "application/pdf") message = "Choose a PDF file";
    else if (chosen && chosen.size > 5 * 1024 * 1024) message = "The PDF must be smaller than 5 MB";
    setProblem(message);
    setFile(message ? null : chosen);
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    const saved = await onSubmit(values, file);
    setSaving(false);
    if (saved && !editing) {
      setValues({ name: "", occasion: "", description: "" });
      setFile(null);
      e.target.reset();
    }
  }

  return (
    <form className="box vibe-form" onSubmit={handleSubmit}>
      <div className="form-grid" style={{ "--cols": 3 }}>
        {FIELDS.map(([name, label, placeholder, max]) => (
          <div className="form-field" key={name}>
            <label htmlFor={`template-${name}`}>{label}</label>
            <input
              id={`template-${name}`}
              placeholder={placeholder}
              value={values[name]}
              maxLength={max}
              minLength={name === "description" ? 5 : 2}
              required
              onChange={(e) => setValues({ ...values, [name]: e.target.value })}
            />
          </div>
        ))}
      </div>
      <div className="template-foot">
        <div>
          <span className="small-label">Template PDF (optional)</span>
          <div className="file-row">
            <label className="file-button">
              Upload PDF
              <input type="file" accept="application/pdf" onChange={choose} />
            </label>
            <span>{file ? file.name : editing?.has_pdf ? "A PDF is attached" : "No file selected"}</span>
            {editing?.has_pdf && !file && (
              <button type="button" className="link-btn link-btn--danger" onClick={onRemovePdf}>Remove PDF</button>
            )}
          </div>
          {problem && <p className="field-error">{problem}</p>}
        </div>
        <div className="form-actions">
          {editing && <button type="button" className="btn-cancel" onClick={onCancel}>Cancel</button>}
          <button type="submit" className="btn-add" disabled={saving}>{editing ? "Save" : "Add"}</button>
        </div>
      </div>
    </form>
  );
}
