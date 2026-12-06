/**
 * The recordings the editing and sound simulations play (src/demos/audio/<id>.mp3): where each one
 * comes from, its licence, and how it was cut and mixed.
 *
 *   bun scripts/sounds.ts           # downloads the sources and writes src/demos/audio/*.mp3 (needs ffmpeg)
 *   bun scripts/sounds.ts --check   # downloads nothing: files, recipes, SOUND_IDS and LICENSE-CONTENT.md agree,
 *                                   # and every source is declared CC0 or public domain below
 *
 * Only two licences are accepted: CC0 1.0 and the public domain. Both let these files sit in an MIT
 * repository and be cut, mixed and republished, also commercially, without any condition. A source
 * under CC BY, CC BY-SA, CC BY-NC or a "royalty-free" site licence (Pixabay, BBC Sound Effects,
 * Sonniss…) is refused. Authors are credited anyway, in LICENSE-CONTENT.md.
 *
 * --check trusts the `licence` written in SOURCES: it cannot read the source's page. Whoever adds a source
 * checks the licence on that page (`page`, the one LICENSE-CONTENT.md links) before writing it here.
 *
 * Music: both the composition and the recording have to be free. The pieces here were written before
 * 1910 by composers who died before 1935; the recordings were released into the public domain by
 * Musopen or are works of the US government (United States Marine Band).
 */
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { SOUND_IDS, type SoundId } from '../src/demos/audio';

const ROOT = resolve(import.meta.dir, '..');
const OUT = join(ROOT, 'src/demos/audio');
const CACHE = join(ROOT, 'node_modules/.cache/scene-sounds');

type Licence = 'CC0-1.0' | 'public-domain';
const LICENCES: readonly Licence[] = ['CC0-1.0', 'public-domain'];

interface Source {
  title: string;
  author: string;
  licence: Licence;
  /** The page that states the licence. */
  page: string;
  /** The file downloaded. Freesound: the high-quality preview, which anyone can fetch without an account. */
  file: string;
}

export const SOURCES = {
  train: {
    title: 'steam-train-whistle.wav',
    author: 'gadzooks (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/188240/',
    file: 'https://cdn.freesound.org/previews/188/188240_44431-hq.mp3',
  },
  room: {
    title: 'Apartment Room Tone.wav',
    author: 'cMilan (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/426767/',
    file: 'https://cdn.freesound.org/previews/426/426767_7905750-hq.mp3',
  },
  night: {
    title: 'Ambience_Night_Loop_Stereo.wav',
    author: 'Nox_Sound (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/482118/',
    file: 'https://cdn.freesound.org/previews/482/482118_9250976-hq.mp3',
  },
  country: {
    title: 'Countryside',
    author: 'brunoboselli (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/458113/',
    file: 'https://cdn.freesound.org/previews/458/458113_300738-hq.mp3',
  },
  knock: {
    title: 'Knock on the door',
    author: 'HunteR4708 (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/256513/',
    file: 'https://cdn.freesound.org/previews/256/256513_4772965-hq.mp3',
  },
  thunder: {
    title: 'Thunder Clap OWB KY 441x16.wav',
    author: 'Dave Welsh (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/194364/',
    file: 'https://cdn.freesound.org/previews/194/194364_1985044-hq.mp3',
  },
  steps: {
    title: 'Footsteps_6_Dirt_shoe.wav',
    author: 'monte32 (Freesound)',
    licence: 'CC0-1.0',
    page: 'https://freesound.org/s/353799/',
    file: 'https://cdn.freesound.org/previews/353/353799_5337613-hq.mp3',
  },
  maple: {
    title: 'Maple Leaf Rag (Scott Joplin, 1899), United States Marine Band, 1906 recording',
    author: 'United States Marine Band',
    licence: 'public-domain',
    page: "https://commons.wikimedia.org/wiki/File:1906_-_Scott_Joplin's_Maple_Leaf_Rag_(1899)_played_by_the_United_States_Marine_Band.ogg",
    file: 'https://upload.wikimedia.org/wikipedia/commons/3/3a/1906_-_Scott_Joplin%27s_Maple_Leaf_Rag_%281899%29_played_by_the_United_States_Marine_Band.ogg',
  },
  morning: {
    title: 'Peer Gynt Suite No. 1: Morning Mood (Edvard Grieg)',
    author: 'Musopen Symphony',
    licence: 'public-domain',
    page: 'https://commons.wikimedia.org/wiki/File:Grieg_-_Peer_Gynt_Suite_No._1,_Op._46_-_I._Morning_Mood_(Musopen_Symphony).flac',
    file: 'https://upload.wikimedia.org/wikipedia/commons/c/c2/Grieg_-_Peer_Gynt_Suite_No._1%2C_Op._46_-_I._Morning_Mood_%28Musopen_Symphony%29.flac',
  },
  mountain: {
    title: 'Peer Gynt Suite No. 1: In the Hall of the Mountain King (Edvard Grieg)',
    author: 'Musopen Symphony Orchestra',
    licence: 'public-domain',
    page: 'https://commons.wikimedia.org/wiki/File:Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg',
    file: 'https://upload.wikimedia.org/wikipedia/commons/b/bb/Musopen_-_In_the_Hall_Of_The_Mountain_King.ogg',
  },
  march: {
    title: 'The Washington Post (John Philip Sousa, 1889), 2017 recording',
    author: 'United States Marine Band',
    licence: 'public-domain',
    page: 'https://commons.wikimedia.org/wiki/File:Sousa%27s_%22The_Washington_Post%22_-_United_States_Marine_Band_(2017).mp3',
    file: 'https://upload.wikimedia.org/wikipedia/commons/8/8d/Sousa%27s_%22The_Washington_Post%22_-_United_States_Marine_Band_%282017%29.mp3',
  },
  bennet: {
    title: 'Pride and Prejudice (Jane Austen), chapter 1, dramatic reading',
    author: 'LibriVox volunteers',
    licence: 'public-domain',
    page: 'https://librivox.org/pride-and-prejudice-by-jane-austen-3/',
    file: 'https://www.archive.org/download/prideandprejudice_1107_librivox/prideandprejudice_01_austen_64kb.mp3',
  },
  ishmael: {
    title: 'Moby Dick (Herman Melville), chapter 1',
    author: 'Stewart Wills (LibriVox)',
    licence: 'public-domain',
    page: 'https://librivox.org/moby-dick-by-herman-melville',
    file: 'https://www.archive.org/download/moby_dick_librivox/mobydick_001_002_melville_64kb.mp3',
  },
} satisfies Record<string, Source>;

type SourceId = keyof typeof SOURCES;

/** A stretch of a source, placed on the output's own timeline. Times in seconds. */
interface Piece {
  src: SourceId;
  from: number;
  to: number;
  /** Where it starts in the output. */
  at?: number;
  /** Gain in dB before mixing. */
  gain?: number;
  /** Fade in / out, in seconds. */
  fade?: [number, number];
}

interface Recipe {
  /** What is heard, and where it is used. */
  note: string;
  pieces: Piece[];
  /** Integrated loudness of the result (EBU R128), so that one simulation's tracks sit together. */
  lufs: number;
  /** An ffmpeg filter applied after mixing: a small loudspeaker, a telephone line. */
  filter?: string;
  /** Pads the end with silence: a clip may read past the last phrase of a slot. */
  length?: number;
}

/** The six steps of SOURCES.steps (where each one starts, found with ffmpeg silencedetect). */
const STEP = [0.33, 1.32, 2.29, 3.21, 4.18, 5.15].map((t) => ({ from: t - 0.01, to: t + 0.44 }));

const RADIO = 'highpass=f=300,lowpass=f=3200,acompressor=threshold=-18dB:ratio=3';
const PHONE = 'highpass=f=400,lowpass=f=3000,acompressor=threshold=-20dB:ratio=4';

/**
 * Slots: voice-a, voice-b and steps hold several separate phrases or steps at fixed times, so that
 * a clip in src/demos/editSpecs.ts can pick one with `offset` (voice-a: 0, 2.5, 4.5; voice-b: 0, 5.5, 7.5;
 * steps: every 0.5 s). The voices were told apart by pitch: voice-a is a man, voice-b a woman.
 */
export const RECIPES: Record<SoundId, Recipe> = {
  room: { note: 'Room tone of a flat. sound-bridge, silence', pieces: [{ src: 'room', from: 2, to: 10, fade: [0.3, 0.3] }], lufs: -31 },
  night: { note: 'Crickets at night, almost silence. smash-cut', pieces: [{ src: 'night', from: 4.6, to: 8.6, fade: [0.3, 0.3] }], lufs: -36 },
  country: { note: 'Countryside at dawn: wind, insects, birds. voice-over', pieces: [{ src: 'country', from: 2, to: 10, fade: [0.3, 0.3] }], lufs: -27 },
  walk: {
    note: 'The countryside with footsteps on dirt. non-diegetic-sound',
    pieces: [
      { src: 'country', from: 2, to: 9, fade: [0.3, 0.3] },
      ...[0, 1, 2, 3, 4, 5, 0, 1, 2, 3, 4, 5].map((k, i): Piece => ({ src: 'steps', ...STEP[k], at: 0.3 + i * 0.55, gain: -4, fade: [0.005, 0.08] })),
    ],
    lufs: -24,
  },
  train: { note: 'A steam train whistling, then running. sound-bridge, smash-cut', pieces: [{ src: 'train', from: 0, to: 5.6, fade: [0.01, 0.6] }], lufs: -17 },
  knock: {
    note: 'Knocking on a wooden door: three knocks, a burst, three knocks. offscreen-sound',
    pieces: [
      { src: 'knock', from: 0, to: 0.8, at: 0, fade: [0.005, 0.1] },
      { src: 'knock', from: 1.8, to: 3.12, at: 1.05, fade: [0.005, 0.1] },
      { src: 'knock', from: 0, to: 0.8, at: 2.75, fade: [0.005, 0.1] },
    ],
    lufs: -18,
  },
  thunder: { note: 'A thunderclap and its rumble. silence', pieces: [{ src: 'thunder', from: 14.45, to: 17, fade: [0.01, 0.5] }], lufs: -15 },
  steps: {
    note: 'Six footsteps on dirt, one every 0.5 s. foley',
    pieces: [0, 1, 2, 3, 4, 5].map((k): Piece => ({ src: 'steps', ...STEP[k], at: k * 0.5, fade: [0.005, 0.06] })),
    lufs: -20,
  },
  radio: {
    note: 'Maple Leaf Rag through a small loudspeaker. diegetic-sound',
    pieces: [{ src: 'maple', from: 0.5, to: 8.5, fade: [0.02, 0.4] }],
    lufs: -21,
    filter: RADIO,
  },
  score: { note: 'Morning Mood: flute over strings. non-diegetic-sound', pieces: [{ src: 'morning', from: 0.2, to: 7.4, fade: [0.05, 0.6] }], lufs: -21 },
  motif: {
    note: 'The low creeping motif that opens In the Hall of the Mountain King. leitmotif',
    pieces: [{ src: 'mountain', from: 4.28, to: 6.4, fade: [0.01, 0.25] }],
    lufs: -19,
  },
  happy: { note: 'The bright opening of a Sousa march. contrapuntal-sound', pieces: [{ src: 'march', from: 0.12, to: 6.4, fade: [0.01, 0.15] }], lufs: -20 },
  'voice-a': {
    note: 'A man speaking, three phrases at 0, 2.5 and 4.5 s. j-cut-l-cut, shot-reverse-shot',
    pieces: [
      { src: 'bennet', from: 67.75, to: 70.12, at: 0 },
      { src: 'bennet', from: 151.45, to: 153.0, at: 2.5 },
      { src: 'bennet', from: 65.5, to: 67.05, at: 4.5 },
    ],
    length: 6.2,
    lufs: -18,
  },
  'voice-b': {
    note: 'A woman speaking, three phrases at 0, 5.5 and 7.5 s. j-cut-l-cut, shot-reverse-shot',
    pieces: [
      { src: 'bennet', from: 114.6, to: 119.55, at: 0 },
      { src: 'bennet', from: 128.15, to: 129.45, at: 5.5 },
      { src: 'bennet', from: 77.1, to: 78.2, at: 7.5 },
    ],
    length: 9.2,
    lufs: -18,
  },
  talk: { note: 'A woman and a man in conversation. continuity-editing, silence', pieces: [{ src: 'bennet', from: 70.6, to: 80.6 }], lufs: -18 },
  phone: { note: 'The same two voices on a telephone line. split-screen', pieces: [{ src: 'bennet', from: 61.0, to: 67.1 }], lufs: -19, filter: PHONE },
  narrator: {
    note: '"Call me Ishmael. Some years ago, never mind how long precisely…" voice-over',
    pieces: [
      { src: 'ishmael', from: 29.05, to: 30.4, at: 0 },
      { src: 'ishmael', from: 30.8, to: 34.7, at: 1.45 },
    ],
    lufs: -18,
  },
};

/* ---------- check ---------- */

function check(): string[] {
  const problems: string[] = [];
  const files = readdirSync(OUT).filter((f) => f.endsWith('.mp3'));
  const ids = new Set<string>(SOUND_IDS);
  for (const f of files) if (!ids.has(f.slice(0, -4))) problems.push(`src/demos/audio/${f}: not in SOUND_IDS (src/demos/audio/index.ts)`);
  for (const id of SOUND_IDS) {
    if (!files.includes(`${id}.mp3`)) problems.push(`src/demos/audio/${id}.mp3 is missing: run \`bun scripts/sounds.ts\``);
    if (!RECIPES[id]) problems.push(`${id}: no recipe in scripts/sounds.ts`);
  }
  for (const [id, s] of Object.entries(SOURCES) as [string, Source][]) {
    if (!LICENCES.includes(s.licence)) problems.push(`source ${id}: licence "${s.licence}" is not accepted (only ${LICENCES.join(', ')})`);
  }
  const credits = readFileSync(join(ROOT, 'LICENSE-CONTENT.md'), 'utf8');
  for (const id of SOUND_IDS) if (!credits.includes(`\`${id}.mp3\``)) problems.push(`LICENSE-CONTENT.md does not credit ${id}.mp3`);
  for (const s of Object.values(SOURCES) as Source[]) if (!credits.includes(s.page)) problems.push(`LICENSE-CONTENT.md does not link ${s.page}`);
  return problems;
}

/* ---------- build ---------- */

function run(args: string[]): string {
  const p = Bun.spawnSync(['ffmpeg', '-hide_banner', '-nostdin', ...args], { stderr: 'pipe', stdout: 'pipe' });
  const err = p.stderr.toString();
  if (p.exitCode !== 0) throw new Error(`ffmpeg ${args.join(' ')}\n${err}`);
  return err;
}

async function download(id: SourceId): Promise<string> {
  const url = SOURCES[id].file;
  const path = join(CACHE, `${id}${url.slice(url.lastIndexOf('.'))}`);
  if (existsSync(path)) return path;
  const res = await fetch(url, { headers: { 'User-Agent': 'scene-sounds/1.0 (https://github.com/p10node/scene)' } });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  writeFileSync(path, new Uint8Array(await res.arrayBuffer()));
  return path;
}

async function render(id: SoundId, r: Recipe) {
  const srcs = [...new Set(r.pieces.map((p) => p.src))];
  const paths = await Promise.all(srcs.map(download));
  const length = Math.max(r.length ?? 0, ...r.pieces.map((p) => (p.at ?? 0) + p.to - p.from));
  const chains = r.pieces.map((p, k) => {
    const len = p.to - p.from;
    const [fi, fo] = p.fade ?? [0.02, 0.06];
    return (
      `[${srcs.indexOf(p.src)}:a]aresample=44100,aformat=sample_fmts=fltp:channel_layouts=mono,` +
      `atrim=start=${p.from}:end=${p.to},asetpts=PTS-STARTPTS,volume=${p.gain ?? 0}dB,` +
      `afade=t=in:d=${fi},afade=t=out:st=${(len - fo).toFixed(3)}:d=${fo},adelay=${Math.round((p.at ?? 0) * 1000)}:all=1[p${k}]`
    );
  });
  const dur = length.toFixed(3);
  const mix = `${r.pieces.map((_, k) => `[p${k}]`).join('')}amix=inputs=${r.pieces.length}:normalize=0:duration=longest,apad=whole_dur=${dur}${r.filter ? `,${r.filter}` : ''}[m]`;
  const wav = join(CACHE, `${id}.wav`);
  // -t as well as whole_dur: an unbounded apad once wrote an endless file
  run([...paths.flatMap((p) => ['-i', p]), '-filter_complex', [...chains, mix].join(';'), '-map', '[m]', '-t', dur, '-y', wav]);

  const measured = run(['-i', wav, '-af', 'ebur128=framelog=quiet', '-f', 'null', '-']);
  const lufs = Number(/I:\s+(-?[\d.]+) LUFS/.exec(measured.slice(measured.lastIndexOf('Summary')))?.[1]);
  if (!Number.isFinite(lufs)) throw new Error(`${id}: cannot measure the loudness`);
  const gain = (r.lufs - lufs).toFixed(2);
  run([
    '-i',
    wav,
    '-af',
    `volume=${gain}dB,alimiter=limit=0.891:level=0:latency=1`,
    '-ac',
    '1',
    '-ar',
    '44100',
    '-c:a',
    'libmp3lame',
    '-q:a',
    '5',
    '-map_metadata',
    '-1',
    '-id3v2_version',
    '0',
    '-y',
    join(OUT, `${id}.mp3`),
  ]);
  rmSync(wav);
  console.log(`  ${id}.mp3  ${length.toFixed(2)} s  ${lufs.toFixed(1)} → ${r.lufs} LUFS`);
}

if (!import.meta.main) {
  // imported for SOURCES / RECIPES: nothing to run
} else if (process.argv.includes('--check')) {
  const problems = check();
  if (problems.length) {
    console.error(problems.join('\n'));
    process.exit(1);
  }
  console.log(`✓ ${SOUND_IDS.length} sounds, ${Object.keys(SOURCES).length} sources, all declared CC0 or public domain`);
} else {
  mkdirSync(CACHE, { recursive: true });
  console.log(`scene: rendering ${SOUND_IDS.length} sounds into src/demos/audio`);
  for (const id of SOUND_IDS) await render(id, RECIPES[id]);
}
