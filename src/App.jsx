import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useEscalation } from "./hooks/useEscalation";
import { useSoundEffects } from "./hooks/useSoundEffects";
import { loadCustomization } from "./config/assetConfig";
import ChibiCharacter from "./components/ChibiCharacter";
import DialogueBox from "./components/DialogueBox";
import ActionButtons from "./components/ActionButtons";
import VictoryModal from "./components/VictoryModal";
import BackgroundScene from "./components/BackgroundScene";
import ParticleCanvas from "./components/ParticleCanvas";
import AdminPanel from "./components/AdminPanel";
import MusicToggle from "./components/MusicToggle";

export default function App() {
  const [customConfig, setCustomConfig] = useState(() => loadCustomization());

  const {
    stageIndex,
    isVictory,
    currentDialogue,
    victoryData,
    handleNo,
    handleYes,
    reset,
    isMaxStage,
  } = useEscalation(customConfig);

  const { playPop, playAnger, playVictory, toggleBGM } = useSoundEffects();

  const handleNoClick = useCallback(() => {
    playAnger(stageIndex);
    playPop();
    handleNo();
  }, [stageIndex, playAnger, playPop, handleNo]);

  const handleYesClick = useCallback(() => {
    playVictory();
    handleYes();
  }, [playVictory, handleYes]);

  const handleReplay = useCallback(() => {
    reset();
  }, [reset]);

  const handleApplyConfig = useCallback((config) => {
    setCustomConfig(config);
  }, []);

  const shouldShake = stageIndex >= 3;

  return (
    <div
      className={`relative w-full h-full overflow-hidden ${
        shouldShake ? "animate-shake" : ""
      }`}
    >
      <BackgroundScene stageIndex={stageIndex} />

      <div className="relative z-10 flex flex-col items-center justify-between h-full px-4 py-6 sm:py-10">
        {/* Top: Target name */}
        <div className="w-full text-center">
          {customConfig?.targetName && (
            <motion.p
              initial={{ opacity: 0, y: -15 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-white text-xl sm:text-2xl font-extrabold drop-shadow-[0_2px_8px_rgba(0,0,0,0.3)]"
            >
              {customConfig.targetName}
            </motion.p>
          )}
        </div>

        {/* Center: Character + Dialogue */}
        <div className="flex-1 flex flex-col items-center justify-center gap-2 sm:gap-4 w-full max-w-lg">
          <ChibiCharacter stageIndex={stageIndex} isVictory={isVictory} />

          <AnimatePresence mode="wait">
            {!isVictory && (
              <motion.div
                key={stageIndex}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="w-full"
              >
                <DialogueBox text={currentDialogue.text} stageIndex={stageIndex} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom: Buttons + Stage dots */}
        <div className="w-full max-w-lg flex flex-col items-center gap-4">
          <AnimatePresence mode="wait">
            {!isVictory && (
              <motion.div
                key={stageIndex}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                className="w-full"
              >
                <ActionButtons
                  stageIndex={stageIndex}
                  isMaxStage={isMaxStage}
                  isVictory={isVictory}
                  onYes={handleYesClick}
                  onNo={handleNoClick}
                />
              </motion.div>
            )}
          </AnimatePresence>

          {/* Stage progress */}
          {!isVictory && (
            <div className="flex gap-1.5 pb-2">
              {Array.from({ length: 11 }).map((_, i) => (
                <motion.div
                  key={i}
                  initial={false}
                  animate={{
                    scale: i === stageIndex ? 1.3 : 1,
                    backgroundColor: i <= stageIndex
                      ? i === stageIndex
                        ? "#ec4899"
                        : "#f9a8d4"
                      : "rgba(255,255,255,0.25)",
                  }}
                  transition={{ type: "spring", stiffness: 400, damping: 20 }}
                  className="w-2 h-2 rounded-full"
                />
              ))}
            </div>
          )}
        </div>
      </div>

      <VictoryModal
        isVisible={isVictory}
        victoryData={victoryData}
        onReplay={handleReplay}
      />

      <ParticleCanvas isActive={isVictory} />
      <MusicToggle onToggle={toggleBGM} />
      <AdminPanel onApply={handleApplyConfig} />
    </div>
  );
}
