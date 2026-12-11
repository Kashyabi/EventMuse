import { Link } from "react-router-dom";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="footer">
      <Container className="footer-inner">
        <Link to="/" className="logo" aria-label="EventMuse home">
            <span className="logo-mark" aria-hidden="true">✦</span>
            <span className="logo-text">Event<span className="logo-muse">Muse</span></span>
          </Link>
        <nav className="footer-links">
          <Link to="/terms">Terms &amp; Conditions</Link>
          <Link to="/login">Log in</Link>
          <Link to="/register">Sign up</Link>
        </nav>
        <p>© {new Date().getFullYear()} EventMuse. All rights reserved.</p>
      </Container>
    </footer>
  );
}