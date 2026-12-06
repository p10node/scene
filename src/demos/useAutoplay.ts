import { useLayoutEffect, useState } from 'react';

/**
 * Whether a simulation is running: it runs from the start, unless the viewer asked the system for less motion.
 *
 * The first render always says "running". It has to produce the same HTML as scripts/prerender.ts,
 * which cannot know the viewer's setting. The setting is applied right after mounting, before the
 * browser paints and before the first frame of the simulation.
 */
export function useAutoplay() {
  const [playing, setPlaying] = useState(true);
  useLayoutEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) setPlaying(false);
  }, []);
  return [playing, setPlaying] as const;
}
