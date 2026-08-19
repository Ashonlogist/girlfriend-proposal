import { useState, useCallback } from "react";
import { DIALOGUES, VICTORY_DATA } from "../config/dialogueData";

const MAX_STAGE = 10;

export function useEscalation(customConfig) {
  const [stageIndex, setStageIndex] = useState(0);
  const [isVictory, setIsVictory] = useState(false);

  const dialogues = customConfig?.dialogues || DIALOGUES;
  const victoryData = customConfig?.victoryData || VICTORY_DATA;

  const currentDialogue = dialogues.find((d) => d.stage === stageIndex) || dialogues[0];

  const handleNo = useCallback(() => {
    if (isVictory) return;
    setStageIndex((prev) => Math.min(prev + 1, MAX_STAGE));
  }, [isVictory]);

  const handleYes = useCallback(() => {
    setIsVictory(true);
  }, []);

  const reset = useCallback(() => {
    setStageIndex(0);
    setIsVictory(false);
  }, []);

  return {
    stageIndex,
    isVictory,
    currentDialogue,
    victoryData,
    handleNo,
    handleYes,
    reset,
    isMaxStage: stageIndex >= MAX_STAGE,
  };
}
