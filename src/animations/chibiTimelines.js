import gsap from "gsap";

const EMOJI_REACTIONS = {
  1: "?",
  2: "Hmph!",
  3: "...",
  4: "!",
  5: "@#$!",
  6: "!!",
  7: "!!",
  8: "HELP",
  9: "NOW!!",
  10: "\u2764\uFE0F",
};

export function applyStateAnimation(tl, stageIndex, containerRef) {
  const get = (id) => containerRef?.querySelector(`[data-part="${id}"]`);

  const body = get("body");
  const afro = get("afro");
  const head = get("head");
  const eyeL = get("eyeLeft");
  const eyeR = get("eyeRight");
  const pupilL = get("pupilLeft");
  const pupilR = get("pupilRight");
  const browL = get("eyebrowLeft");
  const browR = get("eyebrowRight");
  const mouth = get("mouthPath");
  const armL = get("armLeft");
  const armR = get("armRight");
  const blushL = get("blushLeft");
  const blushR = get("blushRight");
  const sweat = get("sweat");
  const tears = get("tears");
  const steam = get("steam");
  const aura = get("aura");
  const sparkle = get("sparkle");
  const reactionEl = get("reaction");

  if (!body) return;

  const d = 0.5;
  const ease = "power2.out";

  tl.clear();

  // Reset all parts first
  tl.set([body, afro, head, eyeL, eyeR, pupilL, pupilR, browL, browR, armL, armR, blushL, blushR, sweat, tears, steam, aura, sparkle, reactionEl], { clearProps: "all" });

  if (stageIndex === 0) {
    // Nervous - shy pose, blush, slight finger guns
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(-20 28 50)" } });
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(15 -28 50)" } }, "<");
    tl.to(blushL, { duration: d, ease, opacity: 0.9 }, "<");
    tl.to(blushR, { duration: d, ease, opacity: 0.9 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-8,12 Q0,17 8,12" } }, "<");
    tl.to(pupilL, { duration: d * 0.5, ease: "power1.out", attr: { cx: -10 } }, "<");
    tl.to(pupilR, { duration: d * 0.5, ease: "power1.out", attr: { cx: 10 } }, "<");
  }

  if (stageIndex === 1) {
    // Confused - head tilt, raised brow
    tl.to(head, { duration: d, ease, attr: { transform: "rotate(10 0 -5)" } });
    tl.to(browL, { duration: d, ease, attr: { d: "M-24,-20 Q-14,-28 -4,-20" } }, "<");
    tl.to(browR, { duration: d, ease, attr: { d: "M4,-16 Q14,-18 24,-14" } }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-6,14 Q0,10 6,14" } }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 2) {
    // Playful pout - arms crossed, wink
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(40 -28 50)" } });
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(-40 28 50)" } }, "<");
    tl.to(eyeR, { duration: d * 0.3, ease, scaleY: 0.1 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-6,13 Q0,10 6,13" } }, "<");
    tl.to(blushL, { duration: d, ease, opacity: 1 }, "<");
    tl.to(blushR, { duration: d, ease, opacity: 1 }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 3) {
    // Sad - droopy eyes, tears start
    tl.to(head, { duration: d, ease, attr: { transform: "translateY(4)" } });
    tl.to(eyeL, { duration: d, ease, scaleY: 0.6, y: 3 }, "<");
    tl.to(eyeR, { duration: d, ease, scaleY: 0.6, y: 3 }, "<");
    tl.to(browL, { duration: d, ease, attr: { d: "M-24,-14 Q-14,-18 -4,-16" } }, "<");
    tl.to(browR, { duration: d, ease, attr: { d: "M4,-16 Q14,-18 24,-14" } }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-8,15 Q0,11 8,15" } }, "<");
    tl.to(tears, { duration: d * 0.8, ease, opacity: 0.8, y: 5 }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 4) {
    // Flustered - red face, steam, hands to cheeks
    tl.to(blushL, { duration: d, ease, opacity: 1, scaleX: 1.3 });
    tl.to(blushR, { duration: d, ease, opacity: 1, scaleX: 1.3 }, "<");
    tl.to(steam, { duration: d, ease, opacity: 1, y: -5 }, "<");
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(-25 -28 50)" } }, "<");
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(25 28 50)" } }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-6,14 Q0,18 6,14" } }, "<");
    tl.to(eyeL, { duration: d, ease, scaleY: 1.2 }, "<");
    tl.to(eyeR, { duration: d, ease, scaleY: 1.2 }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 5) {
    // Angry - puffed, steam intense, fists
    tl.to(steam, { duration: d, ease, opacity: 1, y: -8 });
    tl.to(blushL, { duration: d, ease, opacity: 1, fill: "#ff4444" }, "<");
    tl.to(blushR, { duration: d, ease, opacity: 1, fill: "#ff4444" }, "<");
    tl.to(browL, { duration: d, ease, attr: { d: "M-24,-14 Q-14,-22 -4,-18" } }, "<");
    tl.to(browR, { duration: d, ease, attr: { d: "M4,-18 Q14,-22 24,-14" } }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-10,13 Q0,16 10,13" } }, "<");
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(-35 -28 50)" } }, "<");
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(35 28 50)" } }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 6) {
    // Inflated - body grows, aura appears
    tl.to(body, { duration: d, ease, scaleX: 1.25, scaleY: 1.15, transformOrigin: "center bottom" });
    tl.to(afro, { duration: d, ease, scaleX: 1.1, scaleY: 1.08 }, "<");
    tl.to(head, { duration: d, ease, scaleX: 1.1, scaleY: 1.05, y: -4 }, "<");
    tl.to(aura, { duration: d, ease, opacity: 0.4 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-10,12 Q0,18 10,12" } }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 7) {
    // Alarmed - eyes wide, mouth open, vibrate
    tl.to(body, { duration: d, ease, scaleX: 1.15, scaleY: 1.08, transformOrigin: "center bottom" });
    tl.to(eyeL, { duration: d, ease, scaleX: 1.3, scaleY: 1.3 }, "<");
    tl.to(eyeR, { duration: d, ease, scaleX: 1.3, scaleY: 1.3 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-10,14 Q0,20 10,14" } }, "<");
    tl.to(aura, { duration: d, ease, opacity: 0.5 }, "<");
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(-50 -28 50)" } }, "<");
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(50 28 50)" } }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 8) {
    // Floating away - lift up, arms flail
    tl.to(body, { duration: 1, ease: "sine.inOut", y: -20 });
    tl.to(afro, { duration: 1, ease: "sine.inOut", y: -20 }, "<");
    tl.to(head, { duration: 1, ease: "sine.inOut", y: -20 }, "<");
    tl.to(armL, { duration: 0.3, ease, attr: { transform: "rotate(-55 -28 50)" } });
    tl.to(armR, { duration: 0.3, ease, attr: { transform: "rotate(55 28 50)" } }, "<");
    tl.to(tears, { duration: d, ease, opacity: 1, y: 10 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-10,15 Q0,10 10,15" } }, "<");
    tl.to(aura, { duration: d, ease, opacity: 0.3 }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 9) {
    // Demanding - point forward, intense
    tl.to(armR, { duration: d, ease, attr: { transform: "rotate(-80 28 50)" } });
    tl.to(armL, { duration: d, ease, attr: { transform: "rotate(20 -28 50)" } }, "<");
    tl.to(browL, { duration: d, ease, attr: { d: "M-24,-16 Q-14,-26 -4,-20" } }, "<");
    tl.to(browR, { duration: d, ease, attr: { d: "M4,-20 Q14,-26 24,-16" } }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-10,12 Q0,17 10,12" } }, "<");
    tl.to(aura, { duration: d, ease, opacity: 0.6 }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }

  if (stageIndex === 10) {
    // Explosive - full power, fire aura
    tl.to(aura, { duration: d, ease, opacity: 1, scaleX: 1.4, scaleY: 1.4 });
    tl.to(afro, { duration: d, ease, scaleY: 1.15, y: -5 }, "<");
    tl.to(mouth, { duration: d, ease, attr: { d: "M-12,12 Q0,20 12,12" } }, "<");
    tl.to(sparkle, { duration: d, ease, opacity: 1 }, "<");
    tl.to(browL, { duration: d, ease, attr: { d: "M-24,-14 Q-14,-24 -4,-18" } }, "<");
    tl.to(browR, { duration: d, ease, attr: { d: "M4,-18 Q14,-24 24,-14" } }, "<");
    tl.to(reactionEl, { duration: 0.3, ease, opacity: 1 });
  }
}

export function getReactionEmoji(stageIndex) {
  return EMOJI_REACTIONS[stageIndex] || "";
}

export function startIdleBounce(containerRef) {
  const body = containerRef?.querySelector('[data-part="body"]');
  const afro = containerRef?.querySelector('[data-part="afro"]');
  const head = containerRef?.querySelector('[data-part="head"]');
  if (!body || !afro || !head) return null;

  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  tl.to([body, afro, head], { y: -3, duration: 1.4, ease: "sine.inOut" });
  return tl;
}

export function startVictoryJump(containerRef) {
  const body = containerRef?.querySelector('[data-part="body"]');
  const afro = containerRef?.querySelector('[data-part="afro"]');
  const head = containerRef?.querySelector('[data-part="head"]');
  if (!body || !afro || !head) return null;

  const tl = gsap.timeline({ repeat: -1, yoyo: true });
  tl.to([body, afro, head], { y: -18, duration: 0.45, ease: "power2.out" });
  return tl;
}
