import { useSyncExternalStore } from 'react';
import type { SoundId } from './audio';

/**
 * The sound of the editing and sound simulations: real recordings (src/demos/audio, all in the public
 * domain or under CC0) played through the Web Audio API in step with the playhead.
 *
 * Sound is off until the viewer turns it on. That click is also what browsers need before a page may
 * make sound. The choice lasts while the site stays open (moving between pages keeps it), not across
 * reloads: a page that starts making noise by itself is worse than one more click.
 */

const URLS = import.meta.glob<string>('./audio/*.mp3', { query: '?url', import: 'default', eager: true });
const url = (id: SoundId) => URLS[`./audio/${id}.mp3`];

/** One clip of a simulation's timeline, with the recording it plays. */
export interface SoundClip {
  from: number;
  to: number;
  sound: SoundId;
  /** Where in the recording the clip starts, in seconds. */
  offset?: number;
  /** 1 = as recorded (every file is already levelled, see scripts/sounds.ts). */
  gain?: number;
  /** Fade in / out, in seconds. */
  fade?: [number, number];
}

let ctx: AudioContext | null = null;
let out: GainNode | null = null;
let on = false;
const listeners = new Set<() => void>();
const buffers = new Map<SoundId, Promise<AudioBuffer>>();

const notify = () => {
  for (const l of listeners) l();
};

/** The shared context, created on first use; null where the browser has no Web Audio or refuses one. */
function context(): AudioContext | null {
  if (!ctx) {
    try {
      ctx = new AudioContext();
    } catch {
      return null;
    }
    out = ctx.createGain();
    out.gain.value = 0.9;
    out.connect(ctx.destination);
    // Safari can suspend the context on its own (a phone call, the tab in the background)
    ctx.addEventListener('statechange', notify);
  }
  return ctx;
}

function load(id: SoundId): Promise<AudioBuffer> {
  let p = buffers.get(id);
  if (!p) {
    p = fetch(url(id))
      .then((r) => {
        if (!r.ok) throw new Error(`${id}: HTTP ${r.status}`);
        return r.arrayBuffer();
      })
      .then((b) => {
        const c = context();
        if (!c) throw new Error('no Web Audio');
        return c.decodeAudioData(b);
      });
    // a failed download is tried again next time instead of staying broken
    p.catch(() => buffers.delete(id));
    buffers.set(id, p);
  }
  return p;
}

/** Turns sound on or off. Call it from a click: only a user gesture lets the context start. */
export function setSound(next: boolean) {
  const c = next ? context() : null;
  // without Web Audio the button stays off instead of claiming a sound that cannot play
  on = next && !!c;
  if (c) void c.resume();
  notify();
}

/** Lets the context start again after a click (on Play, for example) if it was suspended. */
export function wakeSound() {
  if (on && ctx && ctx.state !== 'running') void ctx.resume();
}

const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => listeners.delete(l);
};

/** Whether the viewer turned sound on. */
export const useSoundOn = () =>
  useSyncExternalStore(
    subscribe,
    () => on,
    () => false,
  );

/** Whether sound can actually be heard now: turned on, and the browser let the context run. */
export const useSoundLive = () =>
  useSyncExternalStore(
    subscribe,
    () => on && ctx?.state === 'running',
    () => false,
  );

/** Preloads the recordings of a simulation, so that the first pass is not late. */
export function preload(clips: readonly SoundClip[]) {
  for (const c of clips) void load(c.sound).catch(() => {});
}

/**
 * Plays the clips of one simulation. start(t) plays them from timeline position t (stopping what was
 * playing); position() then follows the audio clock, so that picture and sound cannot drift apart.
 */
export class SoundTrack {
  private nodes: { src: AudioBufferSourceNode; gain: GainNode }[] = [];
  private anchor: { t: number; c: number } | null = null;
  private run = 0;

  constructor(private readonly clips: readonly SoundClip[]) {}

  start(t: number) {
    this.stop();
    const c = context();
    if (c?.state !== 'running') return;
    const run = ++this.run;
    this.anchor = { t, c: c.currentTime };
    for (const clip of this.clips) {
      if (clip.to <= t) continue;
      load(clip.sound)
        .then((buf) => {
          if (run === this.run) this.play(c, buf, clip);
        })
        .catch(() => {});
    }
  }

  stop() {
    this.run++;
    this.anchor = null;
    for (const { src, gain } of this.nodes) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
      src.disconnect();
      gain.disconnect();
    }
    this.nodes = [];
  }

  /** The timeline position by the audio clock, or null when no sound is playing. */
  position(): number | null {
    if (!this.anchor || !ctx || ctx.state !== 'running') return null;
    return this.anchor.t + (ctx.currentTime - this.anchor.c);
  }

  private play(c: AudioContext, buf: AudioBuffer, clip: SoundClip) {
    if (!this.anchor || !out) return;
    const begins = this.anchor.c + (clip.from - this.anchor.t);
    // a recording that arrives late (or a start in the middle of a clip) joins at the right point
    const when = Math.max(begins, c.currentTime + 0.01);
    const skip = when - begins;
    const dur = clip.to - clip.from - skip;
    if (dur <= 0.02) return;
    const offset = (clip.offset ?? 0) + skip;
    if (import.meta.env.DEV && offset + dur > buf.duration + 0.01) {
      console.warn(`sound: ${clip.sound} is ${buf.duration.toFixed(2)} s long, a clip asks for ${(offset + dur).toFixed(2)} s`);
    }

    const src = c.createBufferSource();
    src.buffer = buf;
    const g = c.createGain();
    const level = clip.gain ?? 1;
    const [fin, fout] = clip.fade ?? [0.015, 0.05];
    const ramp = skip > 0 ? 0.02 : Math.min(fin, dur / 2);
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(level, when + ramp);
    g.gain.setValueAtTime(level, Math.max(when + ramp, when + dur - fout));
    g.gain.linearRampToValueAtTime(0, when + dur);
    src.connect(g).connect(out);
    src.start(when, offset, dur);
    const node = { src, gain: g };
    this.nodes.push(node);
    src.addEventListener('ended', () => {
      src.disconnect();
      g.disconnect();
      this.nodes = this.nodes.filter((n) => n !== node);
    });
  }
}
