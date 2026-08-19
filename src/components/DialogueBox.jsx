import { motion, AnimatePresence } from "framer-motion";
import { useTypewriter } from "../hooks/useTypewriter";

export default function DialogueBox({ text, stageIndex }) {
  const { displayed, skip, isDone } = useTypewriter(text, 30);

  const intensity = Math.min(stageIndex / 10, 1);

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={stageIndex}
        initial={{ scale: 0.7, opacity: 0, y: 30 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.7, opacity: 0, y: -20 }}
        transition={{ type: "spring", stiffness: 350, damping: 18 }}
        className="relative mx-auto max-w-lg w-full px-4"
      >
        <div
          onClick={skip}
          className="relative cursor-pointer group"
          style={{
            filter: `drop-shadow(0 4px ${8 + stageIndex * 2}px rgba(236,72,153,${0.15 + intensity * 0.2}))`,
          }}
        >
          {/* Bubble */}
          <div
            className="relative bg-white/95 backdrop-blur-md rounded-2xl px-6 py-4
              border-2 transition-colors duration-300"
            style={{
              borderColor: stageIndex >= 5
                ? `rgb(${220 + stageIndex * 3}, ${68 - stageIndex * 3}, ${68 - stageIndex * 3})`
                : "rgb(251, 207, 232)",
            }}
          >
            {/* Tail */}
            <div className="absolute -bottom-3 left-1/2 -translate-x-1/2">
              <div
                className="w-4 h-4 bg-white/95 border-b-2 border-r-2 rotate-45 transition-colors duration-300"
                style={{
                  borderColor: stageIndex >= 5
                    ? `rgb(${220 + stageIndex * 3}, ${68 - stageIndex * 3}, ${68 - stageIndex * 3})`
                    : "rgb(251, 207, 232)",
                }}
              />
            </div>

            {/* Text */}
            <p className="text-gray-800 text-base sm:text-lg font-medium leading-relaxed min-h-[2.5rem]">
              {displayed}
              {!isDone && (
                <span className="inline-block w-[2px] h-5 bg-pink-400 ml-0.5 align-middle animate-pulse" />
              )}
            </p>

            {/* Skip hint */}
            {!isDone && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 0.4 }}
                className="text-[10px] text-gray-400 mt-1.5 text-right select-none"
              >
                tap to skip
              </motion.p>
            )}
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
