import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const FEATURES = [
  { title: "Guest list and RSVPs", text: "Invite people, track who replied and see the final headcount." },
  { title: "Budget tracking", text: "Set a budget, log each cost and see what is left at a glance." },
  { title: "Tasks and deadlines", text: "Break your event into tasks and tick them off as they get done." },
  { title: "Trusted services", text: "Find caterers, venues and decorators and book them in one place." },
];

export default function Features() {
  return (
    <section id="features" className="section">
      <Container>
        <h2>Everything your event needs</h2>
        <div className="feature-grid">
          {FEATURES.map((f) => (
            <FeatureCard key={f.title} {...f} />
          ))}
        </div>
      </Container>
    </section>
  );
}