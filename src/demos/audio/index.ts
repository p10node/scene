/**
 * The recordings the simulations play, one <id>.mp3 each in this folder.
 * Where each one comes from, its licence and how it was cut: scripts/sounds.ts and LICENSE-CONTENT.md.
 */
export const SOUND_IDS = ['room', 'night', 'country', 'walk', 'train', 'knock', 'thunder', 'steps', 'radio', 'score', 'motif', 'happy', 'voice-a', 'voice-b', 'talk', 'phone', 'narrator'] as const;

export type SoundId = (typeof SOUND_IDS)[number];
