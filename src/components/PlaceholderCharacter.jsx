export default function PlaceholderCharacter({ state = 0 }) {
  const expressions = {
    0: { mouth: "M-6,12 Q0,16 6,12", blush: 0.7, brow: "straight" },
    1: { mouth: "M-4,14 Q0,11 4,14", blush: 0.5, brow: "raised" },
    2: { mouth: "M-5,13 Q0,10 5,13", blush: 0.8, brow: "flat" },
    3: { mouth: "M-6,15 Q0,12 6,15", blush: 0.3, brow: "sad" },
    4: { mouth: "M-6,14 Q0,17 6,14", blush: 1, brow: "worried" },
    5: { mouth: "M-8,13 Q0,15 8,13", blush: 1, brow: "angry" },
    6: { mouth: "M-8,12 Q0,16 8,12", blush: 0.6, brow: "angry" },
    7: { mouth: "M-8,14 Q0,18 8,14", blush: 0.4, brow: "raised" },
    8: { mouth: "M-8,15 Q0,12 8,15", blush: 0.3, brow: "sad" },
    9: { mouth: "M-10,12 Q0,16 10,12", blush: 0.5, brow: "angry" },
    10: { mouth: "M-12,12 Q0,18 12,12", blush: 0.8, brow: "angry" },
    victory: { mouth: "M-10,10 Q0,18 10,10", blush: 1, brow: "happy" },
  };

  const expr = expressions[state] || expressions[0];

  const browPath = {
    straight: "M-18,-16 Q-10,-19 -4,-16",
    raised: "M-18,-18 Q-10,-24 -4,-16",
    flat: "M-18,-16 Q-10,-18 -4,-16",
    sad: "M-18,-14 Q-10,-18 -4,-16",
    worried: "M-18,-16 Q-10,-22 -4,-18",
    angry: "M-18,-14 Q-10,-22 -4,-16",
    happy: "M-18,-16 Q-10,-20 -4,-16",
  };

  return (
    <svg viewBox="-80 -100 160 240" className="w-full h-auto">
      <defs>
        <radialGradient id="ph-blush" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#ff6b8a" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#ff6b8a" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="ph-shirt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#4f46e5" />
        </linearGradient>
      </defs>

      {/* Shadow */}
      <ellipse cx="0" cy="110" rx="35" ry="6" fill="rgba(0,0,0,0.08)" />

      {/* Legs */}
      <rect x="-14" y="80" width="12" height="28" rx="6" fill="#C68642" />
      <rect x="2" y="80" width="12" height="28" rx="6" fill="#C68642" />
      <rect x="-16" y="104" width="16" height="10" rx="5" fill="#2d2d2d" />
      <rect x="0" y="104" width="16" height="10" rx="5" fill="#2d2d2d" />

      {/* Body */}
      <rect x="-24" y="35" width="48" height="48" rx="16" fill="url(#ph-shirt)" />
      <g transform="translate(0,58) scale(0.4)">
        <path d="M0,-8 C-8,-20 -24,-8 -12,6 C-6,12 0,18 0,18 C0,18 6,12 12,6 C24,-8 8,-20 0,-8Z" fill="#ff6b8a" opacity="0.8" />
      </g>

      {/* Arms */}
      <path d="M-24,42 Q-42,50 -44,65" fill="none" stroke="#C68642" strokeWidth="10" strokeLinecap="round" />
      <path d="M24,42 Q42,50 44,65" fill="none" stroke="#C68642" strokeWidth="10" strokeLinecap="round" />
      <circle cx="-44" cy="67" r="8" fill="#C68642" />
      <circle cx="44" cy="67" r="8" fill="#C68642" />

      {/* Afro */}
      <ellipse cx="0" cy="-45" rx="52" ry="44" fill="#1a1a1a" />
      <circle cx="-30" cy="-30" r="20" fill="#222" />
      <circle cx="30" cy="-30" r="20" fill="#222" />
      <circle cx="0" cy="-62" rx="28" ry="22" fill="#111" />
      <ellipse cx="-12" cy="-68" rx="10" ry="5" fill="#2a2a2a" opacity="0.5" />

      {/* Head */}
      <circle cx="0" cy="-2" r="36" fill="#C68642" />

      {/* Eyes */}
      <ellipse cx="-12" cy="-5" rx="8" ry="6" fill="white" />
      <ellipse cx="12" cy="-5" rx="8" ry="6" fill="white" />
      <circle cx="-10" cy="-4" r="4.5" fill="#1a1a1a" />
      <circle cx="10" cy="-4" r="4.5" fill="#1a1a1a" />
      <circle cx="-8" cy="-6" r="1.8" fill="white" />
      <circle cx="12" cy="-6" r="1.8" fill="white" />

      {/* Eyebrows */}
      <path d={browPath[expr.brow]} fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />
      <path d={browPath[expr.brow].replace(/-18/g, "4").replace(/-4/g, "18")} fill="none" stroke="#1a1a1a" strokeWidth="2.5" strokeLinecap="round" />

      {/* Nose */}
      <path d="M-1,3 Q0,6 1,3" fill="none" stroke="#a06830" strokeWidth="1.5" strokeLinecap="round" />

      {/* Blush */}
      <ellipse cx="-26" cy="6" rx="9" ry="5" fill="url(#ph-blush)" opacity={expr.blush} />
      <ellipse cx="26" cy="6" rx="9" ry="5" fill="url(#ph-blush)" opacity={expr.blush} />

      {/* Mouth */}
      <path d={expr.mouth} fill="none" stroke="#8B4513" strokeWidth="2.5" strokeLinecap="round" />

      {/* Ears */}
      <ellipse cx="-34" cy="-2" rx="5" ry="7" fill="#C68642" />
      <ellipse cx="-34" cy="-2" rx="2.5" ry="4" fill="#b5753a" />
      <ellipse cx="34" cy="-2" rx="5" ry="7" fill="#C68642" />
      <ellipse cx="34" cy="-2" rx="2.5" ry="4" fill="#b5753a" />

      {/* Label */}
      <text x="0" y="128" textAnchor="middle" fill="#999" fontSize="8" fontFamily="sans-serif">
        placeholder — replace with AI-generated SVG
      </text>
    </svg>
  );
}
