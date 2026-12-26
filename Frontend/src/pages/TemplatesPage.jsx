import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import TemplateForm from "../components/layout/TemplateForm";
import Alert from "../components/ui/Alert";
import { DashHeader } from "../components/dashboard/DashboardParts";
import * as api from "../api/templates";
import "../styles/dashboard.css";

export default function TemplatesPage() {
  const [templates, setTemplates] = useState([]);
  const [editing, setEditing] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api.getTemplates()
      .then((list) => active && setTemplates(list))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  const put = (saved) =>
    setTemplates((list) =>
      list.some((t) => t.id === saved.id) ? list.map((t) => (t.id === saved.id ? saved : t)) : [...list, saved]
    );

  async function save(values, file) {
    setError("");
    try {
      let saved = editing ? await api.updateTemplate(editing.id, values) : await api.createTemplate(values);
      put(saved);
      if (file) {
        try {
          put(await api.uploadPdf(saved.id, file));
        } catch (err) {
          setError(`The template was saved, but the PDF was not: ${err.message}`);
        }
      }
      setEditing(null);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  async function removePdf() {
    try {
      const saved = await api.removePdf(editing.id);
      put(saved);
      setEditing(saved);
    } catch (err) {
      setError(err.message);
    }
  }

  async function remove(template) {
    if (!window.confirm(`Delete the template "${template.name}"?`)) return;
    try {
      await api.deleteTemplate(template.id);
      setTemplates((list) => list.filter((t) => t.id !== template.id));
      if (editing?.id === template.id) setEditing(null);
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="app-shell app-shell--dash">
      <Sidebar />
      <main className="app-main">
        <DashHeader title="Template Management" subtitle="Add, edit and delete reusable event templates." />
        {error && <Alert type="error">{error}</Alert>}
        <div className="stack">
          <TemplateForm
            key={editing?.id ?? "new"}
            editing={editing}
            onSubmit={save}
            onCancel={() => setEditing(null)}
            onRemovePdf={removePdf}
          />
          <div className="box box--flush">
            <h2 className="card-title">Saved Templates</h2>
            <table className="hosts template-table">
              <thead>
                <tr><th>Template</th><th>Occasion</th><th>Description</th><th>PDF</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {templates.map((t) => (
                  <tr key={t.id}>
                    <td><strong>{t.name}</strong></td>
                    <td>{t.occasion}</td>
                    <td>{t.description}</td>
                    <td>
                      {t.has_pdf ? (
                        <a className="file-button" href={api.pdfUrl(t.id)} target="_blank" rel="noreferrer">View PDF</a>
                      ) : "None"}
                    </td>
                    <td className="row-actions">
                      <button type="button" className="link-btn" onClick={() => setEditing(t)}>Edit</button>
                      <button type="button" className="link-btn link-btn--danger" onClick={() => remove(t)}>Delete</button>
                    </td>
                  </tr>
                ))}
                {templates.length === 0 && <tr><td colSpan={5}>No templates yet.</td></tr>}
              </tbody>
            </table>
          </div>
        </div>
      </main>
    </div>
  );
}
