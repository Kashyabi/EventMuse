export default function RsvpSummary({ guests, statuses }) {
  // Reminders open the person's own mail app, addressed to guests who have not answered.
  const waiting = guests.filter((g) => g.rsvp === "Invited" || g.rsvp === "Pending").map((g) => g.email);
  const href = `mailto:?bcc=${encodeURIComponent(waiting.join(","))}&subject=${encodeURIComponent("Please RSVP")}`;

  return (
    <aside className="panel rsvp-summary">
      <h2>RSVP summary</h2>
      {statuses.map((s) => {
        const share = guests.length ? Math.round((guests.filter((g) => g.rsvp === s).length / guests.length) * 100) : 0;
        return (
          <div key={s}>
            <small>{s} - {share}%</small>
            <div className="meter"><span style={{ width: `${share}%` }} /></div>
          </div>
        );
      })}
      {waiting.length > 0 ? (
        <a className="btn-add reminder" href={href}>Send reminders</a>
      ) : (
        <button type="button" className="btn-add reminder" disabled>Send reminders</button>
      )}
    </aside>
  );
}
