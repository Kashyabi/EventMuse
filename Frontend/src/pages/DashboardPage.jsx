import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Card from "../components/ui/Card";
import Alert from "../components/ui/Alert";
import { getMe, getAdminStats, logoutRequest } from "../services/auth";

const formatDateTime = (value) =>
  new Date(value).toLocaleString("en-GB", { dateStyle: "long", timeStyle: "short" });

function Item({ label, children }) {
  return (
    <Card className="dash-item">
      <span className="dash-label">{label}</span>
      {children}
    </Card>
  );
}

export default function DashboardPage() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [registeredUsers, setRegisteredUsers] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function load() {
      try {
        const me = await getMe();
        if (!active) return;
        setUser(me);

        if (me.role === "admin") {
          const stats = await getAdminStats();
          if (active) setRegisteredUsers(stats.registered_users);
        }
      } catch (err) {
        if (!active) return;
        if (err.status === 401) navigate("/login", { replace: true });
        else setError(err.message);
      }
    }

    load();
    return () => {
      active = false;
    };
  }, [navigate]);

  const handleLogout = async () => {
    try {
      await logoutRequest();
    } finally {
      navigate("/login", { replace: true });
    }
  };

  return (
    <Layout>
      <section className="dash">
        <Container>
          {error && <Alert type="error">{error}</Alert>}
          {!user && !error && <p>Loading your dashboard…</p>}

          {user && (
            <>
              <div className="dash-head">
                <div>
                  <h1>Hello, {user.name}</h1>
                  <p>Here are your account details.</p>
                </div>
                <button type="button" className="btn btn--ghost" onClick={handleLogout}>
                  Log out
                </button>
              </div>

              <div className="dash-grid">
                <Item label="Name">
                  <span className="dash-value">{user.name}</span>
                </Item>
                <Item label="Role">
                  <span className="dash-badge">{user.role}</span>
                </Item>
                <Item label="Email">
                  <span className="dash-value">{user.email}</span>
                </Item>
                <Item label="Account created">
                  <span className="dash-value">{formatDateTime(user.created_at)}</span>
                </Item>
                {user.role === "admin" && registeredUsers !== null && (
                  <Item label="Registered users">
                    <span className="dash-value">{registeredUsers}</span>
                  </Item>
                )}
              </div>
            </>
          )}
        </Container>
      </section>
    </Layout>
  );
}
