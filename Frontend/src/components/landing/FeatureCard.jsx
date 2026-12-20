import Card from "../ui/Card";

export default function FeatureCard({ title, text, icon }) {
  return (
    <Card className="feature">
      {icon && <span className="feature-icon" aria-hidden="true">{icon}</span>}
      <h3>{title}</h3>
      <p>{text}</p>
    </Card>
  );
}
