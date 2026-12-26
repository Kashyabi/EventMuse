import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import IdeaCard from "../components/layout/IdeaCard";
import Moodboard from "../components/layout/Moodboard";
import Alert from "../components/ui/Alert";
import { DashHeader } from "../components/dashboard/DashboardParts";
import * as api from "../api/vibes";
import "../styles/dashboard.css";

const FIELDS = [
  ["event_type", "Event type", "e.g., Birthday"],
  ["budget", "Budget", "e.g., $2,500"],
  ["mood", "Mood", "e.g., Romantic"],
  ["setting", "Setting", "e.g., Indoor"],
  ["colours", "Colours", "e.g., lavender, gold"],
];
const EMPTY = { event_type: "", budget: "", mood: "", setting: "", colours: "" };

export default function VibeGeneratorPage() {
  const [values, setValues] = useState(EMPTY);
  const [result, setResult] = useState(null); // { idea, request, saved }
  const [items, setItems] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    api.getMoodboard()
      .then((list) => active && setItems(list))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  // Runs a request and shows its error, if any. Returns true when it worked.
  async function attempt(action) {
    setError("");
    try {
      await action();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  function generate(e) {
    e.preventDefault();
    attempt(async () => setResult({ idea: await api.generateIdea(values), request: values, saved: false }));
  }

  const save = () =>
    attempt(async () => {
      setResult({ ...result, saved: true }); // stops a double click saving twice
      try {
        const vibe = await api.saveVibe(result.request);
        setItems((list) => [...list, vibe]);
      } catch (err) {
        setResult({ ...result, saved: false });
        throw err;
      }
    });

  const rename = (id, title) =>
    attempt(async () => {
      const saved = await api.renameVibe(id, title);
      setItems((list) => list.map((v) => (v.id === id ? saved : v)));
    });

  const remove = (id) =>
    attempt(async () => {
      await api.deleteVibe(id);
      setItems((list) => list.filter((v) => v.id !== id));
    });

  return (
    <div className="app-shell app-shell--dash">
      <Sidebar />
      <main className="app-main">
        <DashHeader title="AI Event Vibe Generator" subtitle="Get theme ideas and save them to your moodboard." />
        {error && <Alert type="error">{error}</Alert>}
        <div className="stack">
          <form className="box vibe-form" onSubmit={generate}>
            <div className="form-grid" style={{ "--cols": 5 }}>
              {FIELDS.map(([name, label, placeholder]) => (
                <div className="form-field" key={name}>
                  <label htmlFor={`vibe-${name}`}>{label}</label>
                  <input
                    id={`vibe-${name}`}
                    placeholder={placeholder}
                    value={values[name]}
                    required
                    minLength={name === "budget" ? 1 : 2}
                    onChange={(e) => setValues({ ...values, [name]: e.target.value })}
                  />
                </div>
              ))}
            </div>
            <div className="form-actions">
              <button type="submit" className="btn-add">Add</button>
            </div>
          </form>

          {result && <IdeaCard idea={result.idea} saved={result.saved} onSave={save} />}
          <Moodboard items={items} onRename={rename} onRemove={remove} />
        </div>
      </main>
    </div>
  );
}
