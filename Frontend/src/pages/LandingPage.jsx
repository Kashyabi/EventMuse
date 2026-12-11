import Layout from "../components/layout/Layout";
import Container from "../components/layout/Container";
import Hero from "../components/landing/Hero";
import Features from "../components/landing/Features";
import HowItWorks from "../components/landing/HowItWorks";
import Button from "../components/ui/Button";

export default function LandingPage() {
  return (
    <Layout>
      <Hero />
      <Features />
      <HowItWorks />
      <section className="section cta">
        <Container>
          <h2>Ready to plan your next event?</h2>
          <Button to="/register" variant="dark">Get started</Button>
        </Container>
      </section>
    </Layout>
  );
}