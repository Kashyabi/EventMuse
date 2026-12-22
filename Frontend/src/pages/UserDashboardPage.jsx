import { useState } from "react";
import { Link } from "react-router-dom";
import Sidebar from "../components/layout/Sidebar";
import { Action, Block, DashHeader, StatCard } from "../components/dashboard/DashboardParts";
import { useAuth } from "../hooks/useAuth";
import { PLANNING_TIPS, RECENT_ACTIVITY, TASKS, UPCOMING_EVENTS } from "../data/sampleData";
import "../styles/dashboard.css";

export default function UserDashboardPage() {
  const { user } = useAuth();
  const [tasks, setTasks] = useState(TASKS);
  const firstName = user.name.trim().split(/\s+/)[0];

  const toggle = (title) =>
    setTasks((list) => list.map((t) => (t.title === title ? { ...t, done: !t.done } : t)));

  return (
    <div className="app-shell app-shell--dash">
      <Sidebar />
      <main className="app-main">
        <DashHeader
          title={`Hi, ${firstName}`}
          subtitle="Welcome back to EventMuse. Here is your live overview across events, guests, and readiness tasks."
        />

        <div className="metric-grid">
          <StatCard tone="yellow" label="Active events" value="3" note="Next: Aug 14" noteTone="accent" />
          <StatCard tone="pink" label="Confirmed guests" value="184" note="26 pending" noteTone="good" />
          <StatCard tone="mint" label="Budget allocated" value="$18,450" note="10% buffer" />
          <StatCard tone="lilac" label="Avg. readiness" value="78%" note="On track" noteTone="good" />
        </div>

        <div className="dash-columns">
          <div>
            <Block title="Upcoming Events" aside={<Link to="/events" className="block-link">View all events</Link>}>
              <div className="stack">
                {UPCOMING_EVENTS.map((e) => (
                  <article key={e.name} className="box event">
                    <div className="row">
                      <div>
                        <h3>{e.name}</h3>
                        <p>{e.meta}</p>
                      </div>
                      <Link to="/events" className="btn-open">Open</Link>
                    </div>
                    <div>
                      <div className="row score">
                        <span>Readiness score</span>
                        <strong>{e.score}%</strong>
                      </div>
                      <div className="bar">
                        <span style={{ width: `${e.score}%` }} />
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </Block>

            <Block title="Next Up Tasks">
              <ul className="box list">
                {tasks.map((t) => (
                  <li key={t.title}>
                    <label className={`task ${t.done ? "is-done" : ""}`}>
                      <input type="checkbox" checked={t.done} onChange={() => toggle(t.title)} />
                      <span>{t.title}</span>
                    </label>
                    <small className={t.done ? "note--good" : ""}>{t.done ? "Done" : t.due}</small>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <div>
            <Block title="Quick Actions">
              <div className="box actions-box">
                <Action primary to="/events" label="+ Create New Event" />
                <Action label="Invite Guests" icon="guests" />
                <Action label="AI Vibe Generator" icon="vibe" />
              </div>
            </Block>

            <Block title="Recent Activity">
              <ul className="box list list--stacked">
                {RECENT_ACTIVITY.map((a) => (
                  <li key={a.title}>
                    <strong>{a.title}</strong>
                    <small>{a.text}</small>
                  </li>
                ))}
              </ul>
            </Block>

            <Block title="Planning Tips">
              <ul className="box list list--stacked">
                {PLANNING_TIPS.map((t) => (
                  <li key={t.title}>
                    <strong>{t.title}</strong>
                    <small>{t.text}</small>
                  </li>
                ))}
              </ul>
            </Block>
          </div>
        </div>
      </main>
    </div>
  );
}
