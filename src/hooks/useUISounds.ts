"use client";

import useSound from "use-sound";

// You can drop 'click.mp3' and 'hover.mp3' in the public folder later!
export function useUISounds() {
  const [playHover] = useSound("/hover.mp3", { volume: 0.25, interrupt: true });
  const [playClick] = useSound("/click.mp3", { volume: 0.5 });

  return { playHover, playClick };
}
