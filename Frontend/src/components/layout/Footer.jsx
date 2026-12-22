import Logo from "../ui/Logo";
import { Link } from "react-router-dom";
import Container from "./Container";

const CONTACT_EMAIL = "hello@eventmuse.com";

export default function Footer() {
  return (
    <footer id="contact" className="footer">
      <Container className="footer-inner">
        <Link to="/" className="logo" aria-label="EventMuse home">
            <Logo />
          </Link>
        <nav className="footer-links">
          <Link to="/login">Log in</Link>
          <Link to="/register">Sign up</Link>
        </nav>
        <p className="footer-contact">
          Contact us: <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </p>
        <p>© {new Date().getFullYear()} EventMuse. All rights reserved.</p>
      </Container>
    </footer>
  );
}