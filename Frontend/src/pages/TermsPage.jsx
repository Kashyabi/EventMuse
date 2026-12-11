import { Link } from "react-router-dom";

const SECTIONS = [
  {
    title: "1. Acceptance of terms",
    body: "By creating an account or using EventMuse, you agree to these Terms & Conditions. If you do not agree, please do not use the platform.",
  },
  {
    title: "2. Your account",
    body: "You are responsible for keeping your login details safe and for all activity under your account. Provide accurate information when you sign up.",
  },
  {
    title: "3. Using EventMuse",
    body: "EventMuse is for planning and organising events, including guests, tasks, budgets and vendors. Do not use it for anything unlawful or to harm other users.",
  },
  {
    title: "4. Your content",
    body: "You own the event details, guest lists and other content you add. You allow EventMuse to store and display it so the service can work for you.",
  },
  {
    title: "5. Privacy",
    body: "We collect only the information needed to run your account and your events. We do not sell your personal information.",
  },
  {
    title: "6. Changes to these terms",
    body: "We may update these terms from time to time. Continuing to use EventMuse after an update means you accept the new terms.",
  },
];

export default function TermsPage() {
  return (
    <main style={{ maxWidth: 820, margin: "0 auto", padding: "64px 24px", color: "#2a2144" }}>
      <h1 style={{ fontSize: 48, fontWeight: 400, margin: "0 0 8px" }}>Terms &amp; Conditions</h1>
      <p style={{ color: "#5a4f78", margin: "0 0 32px" }}>Last updated: December 2026.</p>

      {SECTIONS.map((s) => (
        <section key={s.title} style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 20, margin: "0 0 6px", color: "#5b36a8" }}>{s.title}</h2>
          <p style={{ margin: 0, lineHeight: 1.7 }}>{s.body}</p>
        </section>
      ))}

      <Link to="/register" style={{ color: "#7c4dcc", textDecoration: "none", fontWeight: 600 }}>
        ← Back to sign up
      </Link>
    </main>
  );
}