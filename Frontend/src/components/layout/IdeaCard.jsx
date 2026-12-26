const ART = { birthday: "birthday", wedding: "wedding", festival: "festival" };

export default function IdeaCard({ idea, onSave, saved }) {
  const art = ART[idea.event_type.toLowerCase()] ?? "garden";
  const rows = [
    ["Colours", `${idea.colours} · Setting: ${idea.setting}`],
    ["Decorations", idea.decorations],
    ["Dress code", idea.dress_code],
    ["Cake", idea.cake],
    ["Music", idea.music],
  ];
  return (
    <article className="box idea">
      <div>
        <h2>{idea.title} <span className="pill">{idea.event_type}</span></h2>
        <dl>
          {rows.map(([label, value]) => (
            <div key={label}><dt>{label}:</dt><dd>{value}</dd></div>
          ))}
        </dl>
        <button type="button" className="btn-add" onClick={onSave} disabled={saved}>
          {saved ? "Saved" : "Save to moodboard"}
        </button>
      </div>
      <img src={`/images/${art}.svg`} alt={`${idea.event_type} decoration illustration`} />
    </article>
  );
}
