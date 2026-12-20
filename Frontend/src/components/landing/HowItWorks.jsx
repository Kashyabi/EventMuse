import Container from "../layout/Container";
import FeatureCard from "./FeatureCard";

const svgProps = {
  width: 28,
  height: 28,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
};

const AccountIcon = (
  <svg {...svgProps}>
    <circle cx="9" cy="8" r="4" />
    <path d="M2 21c0-3.9 3.1-7 7-7s7 3.1 7 7" />
    <path d="M19 8v6M16 11h6" />
  </svg>
);

const EventIcon = (
  <svg {...svgProps}>
    <rect x="3" y="5" width="18" height="16" rx="3" />
    <path d="M8 3v4M16 3v4M3 10h18" />
    <path d="m9 15.5 2 2 4-4" />
  </svg>
);

const EnjoyIcon = (
  <svg {...svgProps}>
    <path d="M12 3l1.9 5.1L19 10l-5.1 1.9L12 17l-1.9-5.1L5 10l5.1-1.9L12 3z" />
    <path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8L19 16z" />
  </svg>
);

const STEPS = [
  { title: "Create your account", text: "Sign up with your name and email in a minute.", icon: AccountIcon },
  { title: "Set up your event", text: "Add the date, guests, budget and tasks.", icon: EventIcon },
  { title: "Enjoy the day", text: "Everything is organised, so you can be present.", icon: EnjoyIcon },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tint">
      <Container>
        <h2>How it works</h2>
        <div className="feature-grid steps-grid">
          {STEPS.map((s) => (
            <FeatureCard key={s.title} {...s} />
          ))}
        </div>
      </Container>
    </section>
  );
}
