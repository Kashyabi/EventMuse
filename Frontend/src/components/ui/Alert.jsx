export default function Alert({ type = "error", children }) {
  return <div role="alert" className={`alert alert--${type}`}>{children}</div>;
}