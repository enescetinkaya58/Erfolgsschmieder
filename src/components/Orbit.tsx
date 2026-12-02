// Dekoratives Orbit-Motiv der Marke (Kreise + Satellit), rein grafisch.
export default function Orbit({ className = "", tone = "dark" }: { className?: string; tone?: "dark" | "light" }) {
  const line = tone === "dark" ? "#e2bd8a" : "#12372b";
  return (
    <svg viewBox="0 0 600 600" fill="none" aria-hidden="true" className={className}>
      <circle cx="300" cy="300" r="290" stroke={line} strokeOpacity=".22" />
      <circle cx="300" cy="300" r="210" stroke={line} strokeOpacity=".16" />
      <circle cx="300" cy="300" r="130" stroke={line} strokeOpacity=".12" />
      <circle cx="505" cy="95" r="7" fill={tone === "dark" ? "#e2bd8a" : "#b0702f"} />
    </svg>
  );
}
