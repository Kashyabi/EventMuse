import Container from "../layout/Container";
import Button from "../ui/Button";

export default function Hero() {
  return (
    <section className="hero">
      <span className="dot dot--yellow" />
      <span className="dot dot--pink" />
      <span className="dot dot--mint" />
      <span className="dot dot--lilac" />
      <Container className="hero-inner">
        <h1>
          Plan it all.
          <br />
          Enjoy the day.
        </h1>
        <p>Guests, tasks, budgets and services in one calm place, for every event.</p>
        <div className="hero-actions">
          <Button to="/register" variant="dark">Get started</Button>
          <Button to="/login" variant="ghost">I already have an account</Button>
        </div>
      </Container>
    </section>
  );
}