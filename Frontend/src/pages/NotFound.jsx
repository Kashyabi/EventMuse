import { Link, useNavigate } from "react-router-dom";
import "../styles/notfound.css";

export default function NotFoundPage() {
  const navigate = useNavigate();

  const goBack = () => {
    if (window.history.length > 1) navigate(-1);
    else navigate("/");
  };

  return (
    <div className="nf">
      <section className="nf__left">
        <Link to="/" className="nf__logo">
          <span className="nf__logo-icon">✦</span>
          EventMuse
        </Link>

        <span className="nf__dot nf__dot--yellow" />
        <span className="nf__dot nf__dot--pink" />
        <span className="nf__dot nf__dot--rose" />
        <span className="nf__dot nf__dot--green" />
        <span className="nf__dot nf__dot--blue" />
        <span className="nf__dot nf__dot--lilac" />

        <div className="nf__hero">
          <h1>404</h1>
          <h2>Off the guest list.</h2>
          <p>
            This page wandered away before the doors opened. Your events are still right where
            you left them.
          </p>
        </div>

        <div className="nf__foot">EventMuse · Event Planning Platform</div>
      </section>

      <section className="nf__right">
        <span className="nf__tag">404 · Page not found</span>
        <h2>We couldn't find that page</h2>
        <p>The link may have expired, been moved, or contain a typo. Choose where you'd like to head next.</p>
        <button type="button" className="nf__btn" onClick={goBack}>
          ← Go back
        </button>
      </section>
    </div>
  );
}