import { useEffect, useState } from "react";
import Sidebar from "../components/layout/Sidebar";
import Alert from "../components/ui/Alert";
import Icon from "../components/ui/Icon";
import { Action, Block, DashHeader, StatCard } from "../components/dashboard/DashboardParts";
import { getAdminStats } from "../services/admin";
import { PLATFORM_ACTIVITY, PLATFORM_STATS, RECENT_HOSTS, TOP_TEMPLATES } from "../data/sampleData";
import "../styles/dashboard.css";

export default function AdminDashboardPage() {
  const [registeredUsers, setRegisteredUsers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;
    getAdminStats()
      .then((stats) => active && setRegisteredUsers(stats.registered_users))
      .catch((err) => active && setError(err.message));
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="app-shell app-shell--dash">
      <Sidebar />
      <main className="app-main">
        <DashHeader
          title="Hi, Admin"
          subtitle="Platform overview, recent host signups, and template activity across EventMuse."
        />
        {error && <Alert type="error">{error}</Alert>}

        <div className="metric-grid">
          <StatCard tone="yellow" label="Registered users" value={registeredUsers ?? "–"} />
          <StatCard tone="pink" label="Active events" value={PLATFORM_STATS.activeEvents} note="12 this month" />
          <StatCard tone="mint" label="Available templates" value={PLATFORM_STATS.templates} note="6 categories" />
          <StatCard tone="lilac" label="Inspiration posts" value={PLATFORM_STATS.inspiration} note="4 drafts" noteTone="accent" />
        </div>

        <div className="dash-columns">
          <div>
            <Block title="Recent Event Hosts" aside={<span className="block-note">Last 7 days</span>}>
              <div className="box box--flush">
                <table className="hosts">
                  <thead>
                    <tr>
                      <th>Host</th>
                      <th>Events</th>
                      <th>Last Logged In</th>
                    </tr>
                  </thead>
                  <tbody>
                    {RECENT_HOSTS.map((h) => (
                      <tr key={h.email}>
                        <td>
                          <strong>{h.name}</strong>
                          <small>{h.email}</small>
                        </td>
                        <td>{h.events}</td>
                        <td>{h.seen}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Block>

            <Block title="Platform Activity">
              <ul className="box list">
                {PLATFORM_ACTIVITY.map((a) => (
                  <li key={a.title} className="activity">
                    <Icon name={a.icon} />
                    <div>
                      <strong>{a.title}</strong>
                      <small>{a.text}</small>
                    </div>
                    <small>{a.when}</small>
                  </li>
                ))}
              </ul>
            </Block>
          </div>

          <div>
            <Block title="Quick Actions">
              <div className="box actions-box">
                <Action to="/admin/tips" label="Manage Planning Tips" icon="tips" />
                <Action label="Review Templates" icon="templates" />
                <Action label="Edit Categories" icon="categories" />
              </div>
            </Block>

            <Block title="Top Templates">
              <ul className="box list">
                {TOP_TEMPLATES.map((t) => (
                  <li key={t.name}>
                    <div>
                      <strong>{t.name}</strong>
                      <small>{t.type}</small>
                    </div>
                    <span className="note note--accent">{t.uses} uses</span>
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
