// Character asset configuration
// Each state maps to an SVG file in /src/assets/characters/
// To use: export the SVG as a React component from the file

const characterModules = import.meta.glob("./characters/*.svg", {
  eager: true,
  query: "?react",
  import: "default",
});

const stateFiles = {
  0: "nervous.svg",
  1: "confused.svg",
  2: "pout.svg",
  3: "sad.svg",
  4: "flustered.svg",
  5: "angry.svg",
  6: "inflated.svg",
  7: "alarmed.svg",
  8: "floating.svg",
  9: "demanding.svg",
  10: "explosive.svg",
  victory: "victory.svg",
};

export function getCharacterComponent(stageIndex) {
  const filename = stateFiles[stageIndex] || stateFiles[0];
  const key = `./characters/${filename}`;
  return characterModules[key] || null;
}

export function getAvailableCharacters() {
  return Object.keys(characterModules).map((path) => {
    const filename = path.split("/").pop();
    const stateName = filename.replace(".svg", "");
    return { filename, stateName, path };
  });
}

export function getMissingCharacters() {
  const available = new Set(
    Object.keys(characterModules).map((p) => p.split("/").pop())
  );
  return Object.entries(stateFiles)
    .filter(([_, file]) => !available.has(file))
    .map(([state, file]) => ({ state: Number(state) || state, file }));
}
