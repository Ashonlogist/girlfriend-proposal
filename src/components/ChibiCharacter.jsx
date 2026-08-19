import { useRef, useEffect, useMemo } from "react";
import gsap from "gsap";
import {
  applyStateAnimation,
  startIdleBounce,
  startVictoryJump,
  getReactionEmoji,
} from "../animations/chibiTimelines";
import PlaceholderCharacter from "./PlaceholderCharacter";

// Import all character SVGs
import nervousSVG from "../assets/characters/nervous.svg?react";
import confusedSVG from "../assets/characters/confused.svg?react";
import poutSVG from "../assets/characters/pout.svg?react";
import sadSVG from "../assets/characters/sad.svg?react";
import flusteredSVG from "../assets/characters/flustered.svg?react";
import angrySVG from "../assets/characters/angry.svg?react";
import inflatedSVG from "../assets/characters/inflated.svg?react";
import alarmedSVG from "../assets/characters/alarmed.svg?react";
import floatingSVG from "../assets/characters/floating.svg?react";
import demandingSVG from "../assets/characters/demanding.svg?react";
import explosiveSVG from "../assets/characters/explosive.svg?react";
import victorySVG from "../assets/characters/victory.svg?react";

const CHARACTER_MAP = {
  0: nervousSVG,
  1: confusedSVG,
  2: poutSVG,
  3: sadSVG,
  4: flusteredSVG,
  5: angrySVG,
  6: inflatedSVG,
  7: alarmedSVG,
  8: floatingSVG,
  9: demandingSVG,
  10: explosiveSVG,
  victory: victorySVG,
};

export default function ChibiCharacter({ stageIndex, isVictory }) {
  const containerRef = useRef(null);
  const idleRef = useRef(null);
  const reactionTlRef = useRef(null);

  const CurrentSVG = isVictory ? CHARACTER_MAP.victory : CHARACTER_MAP[stageIndex];

  // GSAP animations on placeholder fallback
  useEffect(() => {
    if (!containerRef.current) return;

    if (idleRef.current) {
      idleRef.current.kill();
      idleRef.current = null;
    }

    if (isVictory) {
      gsap.set(containerRef.current.querySelectorAll("[data-part]"), {
        clearProps: "all",
      });
      idleRef.current = startVictoryJump(containerRef.current);
      return;
    }

    const hasDataParts = containerRef.current.querySelector('[data-part="body"]');
    if (!hasDataParts) return;

    const tl = gsap.timeline();
    applyStateAnimation(tl, stageIndex, containerRef.current);

    if (stageIndex <= 2) {
      idleRef.current = startIdleBounce(containerRef.current);
    }

    return () => tl.kill();
  }, [stageIndex, isVictory, CurrentSVG]);

  // Reaction emoji
  useEffect(() => {
    if (isVictory || !containerRef.current) return;
    const reactionEl = containerRef.current.querySelector('[data-part="reaction"]');
    if (!reactionEl) return;

    const emoji = getReactionEmoji(stageIndex);
    reactionEl.textContent = emoji;

    if (reactionTlRef.current) reactionTlRef.current.kill();

    if (emoji) {
      gsap.set(reactionEl, { opacity: 0, y: 5, scale: 0.5 });
      reactionTlRef.current = gsap.to(reactionEl, {
        opacity: 1,
        y: -15,
        scale: 1,
        duration: 0.5,
        ease: "back.out(2)",
      });
    }

    return () => {
      if (reactionTlRef.current) reactionTlRef.current.kill();
    };
  }, [stageIndex, isVictory]);

  return (
    <div className="relative w-full max-w-[320px] mx-auto select-none">
      <div ref={containerRef} className="w-full h-auto">
        {CurrentSVG ? (
          <CurrentSVG className="w-full h-auto" />
        ) : (
          <PlaceholderCharacter state={stageIndex} />
        )}
      </div>

      {isVictory && (
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div
            className="text-7xl animate-bounce"
            style={{ filter: "drop-shadow(0 0 20px rgba(255,215,0,0.5))" }}
          >
            {"\u{1F389}"}
          </div>
        </div>
      )}
    </div>
  );
}
