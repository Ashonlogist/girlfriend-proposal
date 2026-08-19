import { useRef, useCallback } from "react";
import { ASSETS } from "../config/assetConfig";

export function useSoundEffects() {
  const bgmRef = useRef(null);
  const isPlayingRef = useRef(false);

  const play = useCallback((src, volume = 0.5) => {
    try {
      const audio = new Audio(src);
      audio.volume = volume;
      audio.play().catch(() => {});
      return audio;
    } catch {
      return null;
    }
  }, []);

  const playPop = useCallback(() => {
    play(ASSETS.audio.pop, 0.6);
  }, [play]);

  const playAnger = useCallback(
    (intensity = 1) => {
      const audio = play(ASSETS.audio.anger, 0.4);
      if (audio) {
        audio.playbackRate = 0.8 + intensity * 0.15;
      }
    },
    [play]
  );

  const playVictory = useCallback(() => {
    play(ASSETS.audio.victory, 0.7);
  }, [play]);

  const toggleBGM = useCallback(() => {
    if (!bgmRef.current) {
      bgmRef.current = new Audio(ASSETS.audio.bgm);
      bgmRef.current.loop = true;
      bgmRef.current.volume = 0.3;
    }

    if (isPlayingRef.current) {
      bgmRef.current.pause();
      isPlayingRef.current = false;
    } else {
      bgmRef.current.play().catch(() => {});
      isPlayingRef.current = true;
    }

    return isPlayingRef.current;
  }, []);

  const isBGMPlaying = useCallback(() => isPlayingRef.current, []);

  return { playPop, playAnger, playVictory, toggleBGM, isBGMPlaying };
}
