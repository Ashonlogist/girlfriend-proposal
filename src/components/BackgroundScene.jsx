import BackgroundSVG from "../assets/background.svg?react";

export default function BackgroundScene({ stageIndex }) {
  const redOverlay = Math.max(0, (stageIndex - 2) * 0.06);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* SVG Background */}
      <div className="absolute inset-0">
        <BackgroundSVG className="w-full h-full" />
      </div>

      {/* Floating particles */}
      {Array.from({ length: 15 }).map((_, i) => (
        <div
          key={i}
          className="absolute rounded-full opacity-30"
          style={{
            left: `${5 + (i * 90) / 15}%`,
            width: 3 + Math.random() * 6,
            height: 3 + Math.random() * 6,
            backgroundColor:
              i % 3 === 0 ? "#ffb6c1" : i % 3 === 1 ? "#fff8dc" : "white",
            animation: `float-particle ${7 + Math.random() * 7}s ${
              Math.random() * 10
            }s linear infinite`,
          }}
        />
      ))}

      {/* Red escalation overlay */}
      {redOverlay > 0 && (
        <div
          className="absolute inset-0 transition-opacity duration-500"
          style={{
            backgroundColor: `rgba(220, 38, 38, ${redOverlay})`,
            mixBlendMode: "multiply",
          }}
        />
      )}
    </div>
  );
}
