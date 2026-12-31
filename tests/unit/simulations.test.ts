import { describe, expect, test } from 'bun:test';
import { TECHNIQUE_IDS } from '../../src/content/taxonomy';
import { COLOR_SPECS } from '../../src/demos/colorSpecs';
import { EDIT_SPECS } from '../../src/demos/editSpecs';
import { EN_DEMO } from '../../src/demos/i18n/en';
import { TIME_SPECS } from '../../src/demos/timeSpecs';
import { BODY, distFor, frame, frameHeightAt, lensFor, period, read, type ShotDef, tAt } from '../../src/engine/rig';
import { shotFor } from '../../src/engine/shots';

const specs = (id: string) => [shotFor(id), EDIT_SPECS[id], TIME_SPECS[id], COLOR_SPECS[id]].filter((s) => s !== undefined);

describe('simulations', () => {
  test('every technique has one', () => {
    expect(TECHNIQUE_IDS.filter((id) => !specs(id).length)).toEqual([]);
  });

  test('the camera is somewhere real at every moment of every shot', () => {
    const broken: string[] = [];
    for (const id of TECHNIQUE_IDS) {
      const shot = shotFor(id);
      if (!shot) continue;
      for (let i = 0; i < 50; i++) {
        const { pos, look, lens } = shot.rig(i / 50);
        if (![...pos, ...look, lens].every(Number.isFinite) || lens <= 0 || pos[1] < 0) broken.push(`${id} at ${i / 50}`);
      }
    }
    expect(broken).toEqual([]);
  });

  test('every clip and label of an edit fits in its timeline', () => {
    const broken: string[] = [];
    for (const [id, e] of Object.entries(EDIT_SPECS)) {
      for (const c of [...e.video, ...(e.video2 ?? []), ...e.audio, ...(e.labels ?? [])]) {
        if (c.from < 0 || c.from >= c.to || c.to > e.dur + 0.01) broken.push(`${id}: ${c.from}–${c.to} of ${e.dur} s`);
      }
    }
    expect(broken).toEqual([]);
  });

  // dx() shows the Vietnamese text when the English one is missing, so nothing else would tell
  test('every text of a simulation has an English version', () => {
    const vietnamese = /[ăđơưạảấầẩẫậắằẳẵặẹẻẽếềểễệịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
    const missing = new Set<string>();
    const walk = (v: unknown) => {
      if (typeof v === 'string') {
        if (vietnamese.test(v) && !(v in EN_DEMO)) missing.add(v);
      } else if (v && typeof v === 'object') for (const x of Object.values(v)) walk(x);
    };
    for (const id of TECHNIQUE_IDS) specs(id).forEach(walk);
    expect([...missing]).toEqual([]);
  });
});

describe('camera maths', () => {
  test('frame height, distance and focal length agree with each other', () => {
    for (const lens of [14, 35, 50, 135]) {
      const dist = distFor(1.7, lens);
      expect(frameHeightAt(dist, lens)).toBeCloseTo(1.7, 10);
      expect(lensFor(1.7, dist)).toBeCloseTo(lens, 10);
    }
  });

  test('a shot is named by what the frame shows, whatever the lens', () => {
    const at = [0, BODY.chest, 0] as const;
    const name = (h: number, lens: number, el = 0) => read(frame({ at, h, lens, el }));
    for (const lens of [24, 50, 100]) {
      expect(name(0.4, lens).size).toBe('close-up');
      expect(name(0.85, lens).size).toBe('medium-shot');
      expect(name(2.2, lens).size).toBe('full-shot');
      expect(name(6, lens).size).toBe('wide-shot');
    }
    expect(name(2.2, 35, 40).angle).toBe('high-angle');
    expect(name(2.2, 24).lensClass).toBe('wide-angle-lens');
    expect(name(2.2, 100).lensClass).toBe('telephoto-lens');
  });

  test('a shot runs from 0 to 1 and starts again after its period', () => {
    const still = { dur: 4, rig: () => frame({ at: [0, 1, 0], h: 1, lens: 50 }), watch: '' };
    for (const loop of ['hold', 'pingpong', 'restart'] as const) {
      const def: ShotDef = { ...still, loop };
      expect(tAt(def, 0)).toBe(0);
      expect(tAt(def, 2)).toBeCloseTo(0.5, 10);
      expect(tAt(def, period(def) + 2)).toBeCloseTo(0.5, 10);
    }
    expect(tAt({ ...still, loop: 'pingpong' }, 4.5)).toBe(1);
  });
});
