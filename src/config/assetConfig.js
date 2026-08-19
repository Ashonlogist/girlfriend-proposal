export const ASSETS = {
  audio: {
    pop: "/assets/audio/pop.mp3",
    anger: "/assets/audio/anger.mp3",
    victory: "/assets/audio/cheer.mp3",
    bgm: "/assets/audio/romantic-bgm.mp3",
  },
};

export const CUSTOMIZATION_KEY = "girlfriend-proposal-custom";

export const loadCustomization = () => {
  try {
    const saved = localStorage.getItem(CUSTOMIZATION_KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
};

export const saveCustomization = (data) => {
  try {
    localStorage.setItem(CUSTOMIZATION_KEY, JSON.stringify(data));
  } catch {
    // silently fail
  }
};
