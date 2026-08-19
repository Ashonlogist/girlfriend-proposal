import { motion } from "framer-motion";
import { useCallback, useRef, useState, useEffect } from "react";

const YES_SCALES = [1, 1.2, 1.45, 1.75, 2.1, 2.5, 3.0, 3.6, 4.3, 5.2, 6.2];

export default function ActionButtons({ stageIndex, isMaxStage, isVictory, onYes, onNo }) {
  const noRef = useRef(null);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });

  const yesScale = YES_SCALES[Math.min(stageIndex, 10)] || 1;

  const yesSize = Math.min(16 + stageIndex * 3, 52);
  const noSize = Math.max(16 - stageIndex, 9);

  const noEvasion = useCallback(() => {
    if (stageIndex < 4) return;
    const angle = Math.random() * Math.PI * 2;
    const dist = 20 + stageIndex * 10;
    setNoPos({
      x: Math.cos(angle) * dist,
      y: Math.sin(angle) * dist,
    });
    setTimeout(() => setNoPos({ x: 0, y: 0 }), 250);
  }, [stageIndex]);

  useEffect(() => {
    const el = noRef.current;
    if (!el || stageIndex < 4) return;

    const handleEnter = () => noEvasion();
    const handleTouch = (e) => {
      e.preventDefault();
      noEvasion();
    };

    el.addEventListener("mouseenter", handleEnter);
    el.addEventListener("touchstart", handleTouch, { passive: false });

    return () => {
      el.removeEventListener("mouseenter", handleEnter);
      el.removeEventListener("touchstart", handleTouch);
    };
  }, [stageIndex, noEvasion]);

  if (isVictory) return null;

  const showBrokenNo = stageIndex >= 10;

  return (
    <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-10 px-4">
      {/* YES Button */}
      <motion.button
        onClick={onYes}
        animate={{ scale: yesScale }}
        whileHover={{ scale: yesScale * 1.08 }}
        whileTap={{ scale: yesScale * 0.92 }}
        transition={{ type: "spring", stiffness: 500, damping: 12 }}
        className="relative group cursor-pointer z-10"
      >
        {/* Glow ring */}
        <div
          className="absolute inset-0 rounded-full transition-all duration-300"
          style={{
            background: `radial-gradient(circle, rgba(34,197,94,${0.3 + stageIndex * 0.05}) 0%, transparent 70%)`,
            transform: `scale(${1 + stageIndex * 0.08})`,
          }}
        />

        {/* Button body */}
        <div
          className="relative px-10 py-4 rounded-full font-extrabold text-white
            bg-gradient-to-b from-green-400 to-green-600
            shadow-[0_4px_0_#15803d,0_6px_20px_rgba(34,197,94,0.4)]
            active:shadow-[0_2px_0_#15803d,0_3px_10px_rgba(34,197,94,0.3)]
            active:translate-y-[2px]
            border-2 border-green-300/30
            transition-shadow duration-200"
          style={{
            fontSize: `${yesSize}px`,
            minWidth: `${60 + stageIndex * 8}px`,
          }}
        >
          <span className="relative z-10">YES</span>

          {/* Sparkle accent */}
          {stageIndex >= 5 && (
            <span className="absolute -top-2 -right-2 text-sm animate-pulse">
              {stageIndex >= 8 ? "\u2764\uFE0F" : "\u2728"}
            </span>
          )}
        </div>
      </motion.button>

      {/* NO Button */}
      {!showBrokenNo ? (
        <motion.button
          ref={noRef}
          onClick={onNo}
          animate={{
            x: noPos.x,
            y: noPos.y,
            scale: Math.max(1 - stageIndex * 0.08, 0.35),
            rotate: stageIndex >= 6 ? [0, -8, 8, -8, 0] : 0,
          }}
          whileHover={
            stageIndex >= 4
              ? { scale: Math.max(1 - stageIndex * 0.08, 0.35) * 0.88 }
              : { scale: 1.05 }
          }
          whileTap={{ scale: 0.92 }}
          transition={{ type: "spring", stiffness: 400, damping: 12 }}
          className={`relative px-8 py-3 rounded-full font-bold text-white cursor-pointer
            bg-gradient-to-b from-red-400 to-red-500
            shadow-[0_3px_0_#b91c1c,0_4px_12px_rgba(239,68,68,0.3)]
            active:shadow-[0_1px_0_#b91c1c,0_2px_6px_rgba(239,68,68,0.2)]
            active:translate-y-[2px]
            border border-red-300/30
            transition-shadow duration-200
            ${stageIndex >= 7 ? "animate-shake" : ""}`}
          style={{
            fontSize: `${noSize}px`,
            opacity: Math.max(1 - stageIndex * 0.06, 0.25),
          }}
        >
          NO
        </motion.button>
      ) : (
        <div className="relative px-8 py-3 rounded-full font-bold text-gray-400
          bg-gray-200 border-2 border-dashed border-gray-300
          opacity-40 cursor-not-allowed select-none"
          style={{ fontSize: "11px" }}
        >
          <span className="line-through">NO</span>
          <span className="absolute -top-2 -right-2 text-xs">{"\u{1F4A5}"}</span>
        </div>
      )}
    </div>
  );
}
