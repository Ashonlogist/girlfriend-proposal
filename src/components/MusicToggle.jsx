import { useState } from "react";
import { motion } from "framer-motion";
import { Volume2, VolumeX } from "lucide-react";

export default function MusicToggle({ onToggle }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const handleToggle = () => {
    const playing = onToggle();
    setIsPlaying(playing);
  };

  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={handleToggle}
      className={`fixed top-4 left-4 z-30 p-2 rounded-full shadow-lg cursor-pointer transition-colors ${
        isPlaying
          ? "bg-pink-500 text-white"
          : "bg-white/80 backdrop-blur-sm text-gray-600 hover:bg-white/95"
      }`}
    >
      {isPlaying ? (
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
        >
          <Volume2 className="w-5 h-5" />
        </motion.div>
      ) : (
        <VolumeX className="w-5 h-5" />
      )}
    </motion.button>
  );
}
