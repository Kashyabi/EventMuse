const COLORS = { yellow: "#ffd370", pink: "#f4a5b8", lilac: "#d1c4f7", mint: "#bce8c9" };

// items: [colour, left %, top %, width px]. left/top mark the centre of the balloon.
export default function Balloons({ items }) {
  return items.map(([color, x, y, w], i) => (
    <svg
      key={i}
      className="balloon"
      style={{ left: `${x}%`, top: `${y}%`, width: w, marginLeft: -w / 2, marginTop: -w * 0.67 }}
      viewBox="0 0 72 162"
      aria-hidden="true"
    >
      <ellipse cx="36" cy="48" rx="36" ry="48" fill={COLORS[color]} />
      <ellipse cx="23" cy="30" rx="8" ry="15" transform="rotate(-12 23 30)" fill="#fff" opacity="0.5" />
      <path d="M36 95l-5 9h10z" fill={COLORS[color]} />
      <path d="M36 104c4 18-7 36 3 57" fill="none" stroke="#6b5a9a" strokeOpacity="0.55" strokeWidth="2" />
    </svg>
  ));
}
