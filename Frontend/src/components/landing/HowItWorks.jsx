import Container from "../layout/Container";

const STEPS = [
  { title: "Create your account", text: "Sign up as a user or an admin." },
  { title: "Set up your event", text: "Add the date, guests, budget and tasks." },
  { title: "Enjoy the day", text: "Everything is organised, so you can be present." },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="section section--tint">
      <Container>
        <h2>How it works</h2>
        <ol className="steps">
          {STEPS.map((s) => (
            <li key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}