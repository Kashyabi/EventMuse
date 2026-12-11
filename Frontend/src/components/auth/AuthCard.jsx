import { Link } from "react-router-dom";


export default function AuthCard({ headline, subtext, children }) {
  return (
    <main className="auth">
      <aside className="auth-panel">
        <span className="dot dot--yellow" />
        <span className="dot dot--pink" />
        <span className="dot dot--mint" />
        <span className="dot dot--lilac" />
        <Link to="/" className="logo" aria-label="EventMuse home">
            <span className="logo-mark" aria-hidden="true">✦</span>
            <span className="logo-text">Event<span className="logo-muse">Muse</span></span>
          </Link>
        <div>
          <h1>{headline}</h1>
          <p>{subtext}</p>
        </div>
      </aside>
      <section className="auth-form-wrap">{children}</section>
    </main>
  );
}