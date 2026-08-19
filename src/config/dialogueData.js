export const DIALOGUES = [
  { stage: 0, text: "Hey... I have something important to ask you. Will you be my girlfriend? \u{1F91A}\u{1F91B}", yesScale: 1.0 },
  { stage: 1, text: "Wait... did you misclick? Are you sure?", yesScale: 1.2 },
  { stage: 2, text: "Hmm... you're teasing me, right? Please say yes!", yesScale: 1.45 },
  { stage: 3, text: "Hey! Don't do this to me! Look how sad I'm getting...", yesScale: 1.75 },
  { stage: 4, text: "I'm starting to get really flustered now! Don't break my heart!", yesScale: 2.1 },
  { stage: 5, text: "Steam is coming out of my ears! Press the green button!!", yesScale: 2.5 },
  { stage: 6, text: "I'm literally inflating like a balloon with frustration!!", yesScale: 3.0 },
  { stage: 7, text: "WARNING: High emotional pressure detected! Pick YES!", yesScale: 3.6 },
  { stage: 8, text: "CRITICAL OVERLOAD! I'M FLOATING AWAY!", yesScale: 4.3 },
  { stage: 9, text: "DON'T PLAY WITH ME! YOU HAVE TO BE MY GIRLFRIEND!!", yesScale: 5.2 },
  { stage: 10, text: "THE 'NO' BUTTON IS BROKEN! YOU HAVE NO CHOICE NOW! \u2764\uFE0F", yesScale: 6.2 },
];

export const VICTORY_DATA = {
  title: "YAY! Best Decision Ever! \u{1F389}\u2764\uFE0F",
  subtitle: "You officially made me the happiest person alive! \u{1F970}",
  quote: "Looking forward to making endless amazing memories together.",
};

export const getDialogue = (stageIndex, customDialogues) => {
  const dialogues = customDialogues || DIALOGUES;
  return dialogues.find((d) => d.stage === stageIndex) || dialogues[0];
};
