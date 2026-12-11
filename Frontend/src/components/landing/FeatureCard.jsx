import Card from "../ui/Card";

export default function FeatureCard({ title, text }) {
  return (
    <Card className="feature">
      <h3>{title}</h3>
      <p>{text}</p>
    </Card>
  );
}