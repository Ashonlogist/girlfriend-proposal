# Character SVG Generation Guide

Each file goes in `src/assets/characters/` and must be exported as a React component.

## File Naming
```
src/assets/characters/
  nervous.svg      (Stage 0)
  confused.svg     (Stage 1)
  pout.svg         (Stage 2)
  sad.svg          (Stage 3)
  flustered.svg    (Stage 4)
  angry.svg        (Stage 5)
  inflated.svg     (Stage 6)
  alarmed.svg      (Stage 7)
  floating.svg     (Stage 8)
  demanding.svg    (Stage 9)
  explosive.svg    (Stage 10)
  victory.svg      (Victory)
```

## AI Tool Prompts

Use **LottieFiles Prompt to Vector** or **Recraft.ai** or **Illustrator AI** with these prompts.

### Base Style (append to every prompt):
```
pop graphic style, chibi kawaii, young black man with large round afro, warm brown skin tone, bold outlines, vibrant flat colors, simple clean vector, transparent background, no text
```

### SVG Requirements:
- viewBox: `-80 -100 160 240`
- Export as inline SVG (not `<svg>` with external references)
- No `<image>` tags — pure vector shapes only
- Consistent proportions across all states

---

### nervous.svg — Stage 0
```
Shy nervous expression, blushing cheeks, one hand doing finger guns pointing forward, other hand scratching back of head, eyes looking away, small sweat drop, standing still idle pose
```
**GSAP targets**: arms, blush, mouth, pupils

### confused.svg — Stage 1
```
Confused expression, head tilted to side, one eyebrow raised, question mark floating above head, hand on chin thinking pose, slight lean
```
**GSAP targets**: head rotation, eyebrows, mouth

### pout.svg — Stage 2
```
Playful pout, arms crossed over chest, one eye closed in wink, slight frown, small blush, leaning back slightly
```
**GSAP targets**: arms, eye (wink), mouth

### sad.svg — Stage 3
```
Sad worried expression, droopy eyes, small tears forming, hands clasped near chest, looking down, body slumped
```
**GSAP targets**: eyes, tears, head position

### flustered.svg — Stage 4
```
Flustered panicked expression, bright red cheeks, steam clouds from afro, hands on cheeks, wide eyes, open mouth
```
**GSAP targets**: blush, steam, arms, eyes

### angry.svg — Stage 5
```
Angry cute expression, puffed cheeks, angry vein on forehead, fists clenched, eyebrows furrowed deep, red face
```
**GSAP targets**: steam, blush, eyebrows, mouth

### inflated.svg — Stage 6
```
Body inflated round like balloon, frustrated gritted teeth, arms spread out, red aura glow, wider body proportions
```
**GSAP targets**: body scale, afro scale, aura

### alarmed.svg — Stage 7
```
Alarmed shocked expression, wide eyes, open mouth gasping, both hands raised up, exclamation mark above head, leaning back
```
**GSAP targets**: eyes, mouth, arms, body

### floating.svg — Stage 8
```
Floating upward off ground, panicked flailing arms and legs, tears streaming, motion lines below feet, rising pose
```
**GSAP targets**: body Y position, arms, tears

### demanding.svg — Stage 9
```
Demanding pointing pose, one arm pointing directly forward, intense determined eyes, other hand on hip, leaning forward aggressively
```
**GSAP targets**: arm rotation, eyebrows, aura

### explosive.svg — Stage 10
```
Explosive power pose, surrounded by fire energy aura, afro hair flowing upward, intense glowing eyes, clenched fist raised, chains breaking around body
```
**GSAP targets**: aura scale, afro, sparkle

### victory.svg
```
Joyful jumping pose, both arms raised high, huge sparkling smile, closed happy eyes, surrounded by hearts and sparkles, celebration energy
```
**GSAP targets**: none needed (confetti handles animation)
