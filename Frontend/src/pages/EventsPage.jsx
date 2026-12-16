import DashboardLayout from "../components/layout/DashboardLayout";

// Static page: sample data only, no API yet.
const EVENTS = [
  { name: "Riya's Birthday Party", date: "2026-10-24", venue: "Garden Venue, Lalitpur", category: "Birthday", budget: "Rs 100,000" },
  { name: "Baby Shower", date: "2026-11-08", venue: "Home", category: "Party", budget: "Rs 60,000" },
  { name: "Sharma Wedding Reception", date: "2026-12-12", venue: "Hotel Hall", category: "Wedding", budget: "Rs 500,000" },
];

const PLANS = [
  { event: "Riya's Birthday Party", risk: "Rain", backup: "Move to the indoor hall" },
  { event: "Baby Shower", risk: "Cook unavailable", backup: "Order catering" },
];

function RowActions() {
  return (
    <td className="actions">
      <button type="button" className="link-btn">Edit</button>
      <button type="button" className="link-btn link-btn--danger">Delete</button>
    </td>
  );
}

function Field({ id, label }) {
  return (
    <div className="form-field">
      <label htmlFor={id}>{label}</label>
      <input id={id} />
    </div>
  );
}

export default function EventsPage() {
  const stop = (e) => e.preventDefault();

  return (
    <DashboardLayout
      title="Events & Plan B Planner"
      subtitle="Manage events and prepare backup plans."
    >
      <section>
        <h2>My events</h2>
        <form className="panel" onSubmit={stop}>
          <div className="form-grid" style={{ "--cols": 5 }}>
            <Field id="event-name" label="Event name" />
            <Field id="event-date" label="Date" />
            <Field id="event-venue" label="Venue" />
            <Field id="event-category" label="Category" />
            <Field id="event-budget" label="Budget (Rs)" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-add">Add</button>
          </div>
        </form>

        <div className="panel table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Date</th>
                <th>Venue</th>
                <th>Category</th>
                <th>Budget</th>
                <th className="actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {EVENTS.map((e) => (
                <tr key={e.name}>
                  <td>{e.name}</td>
                  <td>{e.date}</td>
                  <td>{e.venue}</td>
                  <td><span className="pill">{e.category}</span></td>
                  <td>{e.budget}</td>
                  <RowActions />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2>Plan B Planner</h2>
        <form className="panel" onSubmit={stop}>
          <div className="form-grid" style={{ "--cols": 3 }}>
            <Field id="plan-event" label="Event" />
            <Field id="plan-risk" label="What could go wrong" />
            <Field id="plan-backup" label="Backup plan" />
          </div>
          <div className="form-actions">
            <button type="submit" className="btn-add">Add</button>
          </div>
        </form>

        <div className="panel table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th>Event</th>
                <th>Risk</th>
                <th>Backup plan</th>
                <th className="actions">Actions</th>
              </tr>
            </thead>
            <tbody>
              {PLANS.map((p) => (
                <tr key={p.event}>
                  <td>{p.event}</td>
                  <td>{p.risk}</td>
                  <td>{p.backup}</td>
                  <RowActions />
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </DashboardLayout>
  );
}
