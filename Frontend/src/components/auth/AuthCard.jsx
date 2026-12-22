import Balloons from "../ui/Balloons";
import Logo from "../ui/Logo";
import { Link } from "react-router-dom";


const BALLOONS = [
  ["lilac", 13.8, 16.6, 58],
  ["yellow", 75, 14.5, 72],
  ["pink", 87.5, 22.7, 48],
  ["pink", 35, 31.6, 42],
  ["yellow", 67.5, 75.4, 50],
  ["mint", 81.3, 84.2, 60],
];

export default function AuthCard({ headline, subtext, children }) {
  return (
    <main className="auth">
      <aside className="auth-panel">
        <Balloons items={BALLOONS} />
        <Link to="/" className="logo" aria-label="EventMuse home">
            <Logo />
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