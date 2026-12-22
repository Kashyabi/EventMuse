import Icon from "./Icon";

export default function Logo() {
  return (
    <>
      <span className="logo-mark" aria-hidden="true">
        <Icon name="logo" />
      </span>
      <span className="logo-text">Event<span className="logo-muse">Muse</span></span>
    </>
  );
}
