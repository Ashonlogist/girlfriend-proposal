import { useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";

export default function VictoryModal({ isVisible, victoryData, onReplay }) {
  const intervalRef = useRef(null);

  useEffect(() => {
    if (!isVisible) {
      if (intervalRef.current) clearInterval(intervalRef.current);
      return;
    }

    const fire = () => {
      confetti({
        particleCount: 100,
        spread: 120,
        origin: { y: 0.6 },
        colors: ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3", "#54a0ff", "#5f27cd"],
      });
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 80,
        origin: { x: 0, y: 0.7 },
        colors: ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3"],
      });
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 80,
        origin: { x: 1, y: 0.7 },
        colors: ["#ff6b6b", "#feca57", "#48dbfb", "#ff9ff3"],
      });
    };

    fire();
    intervalRef.current = setInterval(fire, 2000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isVisible]);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/20 backdrop-blur-sm p-4"
        >
          {/* Floating hearts */}
          {Array.from({ length: 20 }).map((_, i) => (
            <motion.div
              key={i}
              initial={{ y: "105vh", opacity: 0 }}
              animate={{
                y: "-10vh",
                opacity: [0, 0.8, 0.8, 0],
                x: Math.sin(i * 0.7) * 40,
              }}
              transition={{
                duration: 5 + Math.random() * 5,
                delay: Math.random() * 3,
                repeat: Infinity,
                ease: "linear",
              }}
              className="absolute text-xl sm:text-2xl pointer-events-none"
              style={{ left: `${5 + (i * 90) / 20}%` }}
            >
              {["\u2764\uFE0F", "\u{1F495}", "\u{1F496}", "\u{1F497}", "\u{1F49C}"][i % 5]}
            </motion.div>
          ))}

          {/* Card */}
          <motion.div
            initial={{ scale: 0, rotate: -15, y: 50 }}
            animate={{ scale: 1, rotate: 0, y: 0 }}
            transition={{ type: "spring", stiffness: 200, damping: 12, delay: 0.2 }}
            className="relative bg-white rounded-3xl p-8 sm:p-10 max-w-md w-full text-center
              shadow-[0_20px_60px_rgba(236,72,153,0.3),0_0_0_4px_rgba(236,72,153,0.1)]"
          >
            {/* Decorative ring */}
            <div className="absolute -inset-1 rounded-3xl bg-gradient-to-r from-pink-400 via-purple-400 to-pink-400 opacity-20 blur-sm -z-10" />

            <motion.div
              initial={{ scale: 0, rotate: -30 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: "spring", delay: 0.4 }}
              className="text-7xl mb-4"
            >
              {"\u{1F389}"}
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="text-2xl sm:text-3xl font-extrabold bg-gradient-to-r from-pink-500 to-purple-500 bg-clip-text text-transparent mb-3"
            >
              {victoryData.title}
            </motion.h2>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-gray-600 text-lg mb-2"
            >
              {victoryData.subtitle}
            </motion.p>

            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="text-gray-400 text-sm italic mb-8"
            >
              "{victoryData.quote}"
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-col sm:flex-row gap-3 justify-center"
            >
              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={onReplay}
                className="px-7 py-3 bg-gradient-to-b from-pink-400 to-pink-600 text-white font-bold rounded-full
                  shadow-[0_4px_0_#be185d,0_6px_16px_rgba(236,72,153,0.3)]
                  active:shadow-[0_2px_0_#be185d] active:translate-y-[2px]
                  cursor-pointer transition-shadow"
              >
                Replay
              </motion.button>

              <motion.button
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => {
                  const text = "She said YES! \u{1F495}";
                  if (navigator.share) {
                    navigator.share({ text }).catch(() => {});
                  } else {
                    navigator.clipboard.writeText(text).catch(() => {});
                  }
                }}
                className="px-7 py-3 bg-gradient-to-b from-purple-400 to-purple-600 text-white font-bold rounded-full
                  shadow-[0_4px_0_#6d28d9,0_6px_16px_rgba(139,92,246,0.3)]
                  active:shadow-[0_2px_0_#6d28d9] active:translate-y-[2px]
                  cursor-pointer transition-shadow"
              >
                Share
              </motion.button>
            </motion.div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
