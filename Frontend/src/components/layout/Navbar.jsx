import { useState } from "react";
import { Link } from "react-router-dom";
import Container from "./Container";
import Button from "../ui/Button";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="nav">
      <Container className="nav-inner">
        <Link to="/" className="logo" aria-label="EventMuse home">
            <span className="logo-mark" aria-hidden="true">✦</span>
            <span className="logo-text">Event<span className="logo-muse">Muse</span></span>
          </Link>
        <button
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-menu"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>
        <nav id="nav-menu" className={`nav-menu ${open ? "is-open" : ""}`}>
          <div className="nav-links">
            <a href="/#features" onClick={close}>Features</a>
            <a href="/#how-it-works" onClick={close}>How it works</a>
            <a href="/#contact" onClick={close}>Contact</a>
          </div>
          <div className="nav-actions">
            <Link to="/login" onClick={close}>Log in</Link>
            <Button to="/register" onClick={close}>Get started</Button>
          </div>
        </nav>
      </Container>
    </header>
  );
}