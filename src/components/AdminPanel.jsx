import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Settings, X, Save, RotateCcw } from "lucide-react";
import { DIALOGUES, VICTORY_DATA } from "../config/dialogueData";
import { loadCustomization, saveCustomization } from "../config/assetConfig";

export default function AdminPanel({ onApply }) {
  const [isOpen, setIsOpen] = useState(false);
  const [config, setConfig] = useState({
    targetName: "",
    dialogues: DIALOGUES.map((d) => ({ ...d })),
    victoryData: { ...VICTORY_DATA },
  });

  useEffect(() => {
    const saved = loadCustomization();
    if (saved) setConfig(saved);
  }, []);

  const handleSave = () => {
    saveCustomization(config);
    onApply(config);
    setIsOpen(false);
  };

  const handleReset = () => {
    const defaultConfig = {
      targetName: "",
      dialogues: DIALOGUES.map((d) => ({ ...d })),
      victoryData: { ...VICTORY_DATA },
    };
    setConfig(defaultConfig);
    saveCustomization(defaultConfig);
    onApply(defaultConfig);
  };

  const updateDialogue = (index, field, value) => {
    setConfig((prev) => {
      const dialogues = [...prev.dialogues];
      dialogues[index] = { ...dialogues[index], [field]: value };
      return { ...prev, dialogues };
    });
  };

  const isEditMode =
    typeof window !== "undefined" &&
    new URLSearchParams(window.location.search).get("mode") === "edit";

  return (
    <>
      {/* Gear icon */}
      <motion.button
        whileHover={{ scale: 1.1, rotate: 90 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(true)}
        className="fixed top-4 right-4 z-30 p-2 bg-white/80 backdrop-blur-sm rounded-full shadow-lg cursor-pointer hover:bg-white/95"
      >
        <Settings className="w-5 h-5 text-gray-600" />
      </motion.button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/40 backdrop-blur-sm flex items-center justify-center p-4"
            onClick={(e) => e.target === e.currentTarget && setIsOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 30 }}
              className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[85vh] overflow-y-auto"
            >
              {/* Header */}
              <div className="flex items-center justify-between p-4 border-b sticky top-0 bg-white rounded-t-2xl">
                <h3 className="text-lg font-bold text-gray-800">
                  {"\u2699\uFE0F"} Customize Proposal
                </h3>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1 hover:bg-gray-100 rounded-full cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-4 space-y-4">
                {/* Target Name */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Target's Name
                  </label>
                  <input
                    type="text"
                    value={config.targetName}
                    onChange={(e) =>
                      setConfig((prev) => ({ ...prev, targetName: e.target.value }))
                    }
                    placeholder="e.g. Dear Sarah..."
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-pink-300 focus:border-pink-400 outline-none"
                  />
                </div>

                {/* Dialogues */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Dialogue per Stage
                  </label>
                  {config.dialogues.map((d, i) => (
                    <div key={i} className="mb-3">
                      <span className="text-xs text-gray-500 font-medium">
                        Stage {d.stage}
                      </span>
                      <input
                        type="text"
                        value={d.text}
                        onChange={(e) => updateDialogue(i, "text", e.target.value)}
                        className="w-full px-3 py-1.5 border border-gray-200 rounded-lg text-sm focus:ring-2 focus:ring-pink-300 outline-none"
                      />
                    </div>
                  ))}
                </div>

                {/* Victory Data */}
                <div className="border-t pt-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Victory Message
                  </label>
                  <input
                    type="text"
                    value={config.victoryData.title}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        victoryData: { ...prev.victoryData, title: e.target.value },
                      }))
                    }
                    placeholder="Victory title"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-300 outline-none mb-2"
                  />
                  <input
                    type="text"
                    value={config.victoryData.subtitle}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        victoryData: { ...prev.victoryData, subtitle: e.target.value },
                      }))
                    }
                    placeholder="Subtitle"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-300 outline-none mb-2"
                  />
                  <input
                    type="text"
                    value={config.victoryData.quote}
                    onChange={(e) =>
                      setConfig((prev) => ({
                        ...prev,
                        victoryData: { ...prev.victoryData, quote: e.target.value },
                      }))
                    }
                    placeholder="Quote"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-pink-300 outline-none"
                  />
                </div>
              </div>

              {/* Footer */}
              <div className="flex gap-3 p-4 border-t sticky bottom-0 bg-white rounded-b-2xl">
                <button
                  onClick={handleReset}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 flex items-center justify-center gap-2 px-4 py-2 bg-pink-500 hover:bg-pink-600 text-white font-bold rounded-lg cursor-pointer"
                >
                  <Save className="w-4 h-4" />
                  Save & Apply
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
