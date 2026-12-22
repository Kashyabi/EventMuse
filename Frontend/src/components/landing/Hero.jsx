import Container from "../layout/Container";
import Button from "../ui/Button";
import Balloons from "../ui/Balloons";

const BALLOONS = [
  ["yellow", 8, 9.5, 72],
  ["lilac", 63, 7.4, 58],
  ["pink", 88.7, 10.8, 48],
  ["yellow", 93, 27.5, 51],
  ["pink", 52.7, 86.6, 48],
  ["mint", 85, 84.6, 60],
];

export default function Hero() {
  return (
    <section className="hero">
      <Balloons items={BALLOONS} />
      <Container className="hero-inner">
        <h1>
          Plan it all.
          <br />
          Enjoy the day.
        </h1>
        <p>Guests, tasks, budgets and services in one calm place, for every event.</p>
        <div className="hero-actions">
          <Button to="/register" variant="dark">Get started</Button>
          <Button to="/login" variant="ghost">Already have an account</Button>
        </div>
      </Container>
    </section>
  );
}