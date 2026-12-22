import { ICONS } from "./iconPaths";

export default function Icon({ name, size = 18 }) {
  const box = name === "clock" ? 14 : 18;
  return (
    <svg width={size} height={size} viewBox={`0 0 ${box} ${box}`} fill="currentColor" aria-hidden="true">
      <path d={ICONS[name]} />
    </svg>
  );
}
