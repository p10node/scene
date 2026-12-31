/**
 * The previs stage: an 18% grey world, characters in ColorChecker colours.
 * Takes the camera/actor/light state from rig.ts and draws one frame.
 */
import {
  ACESFilmicToneMapping,
  BoxGeometry,
  CanvasTexture,
  CapsuleGeometry,
  Color,
  ConeGeometry,
  CylinderGeometry,
  DirectionalLight,
  Fog,
  GridHelper,
  Group,
  HalfFloatType,
  HemisphereLight,
  InstancedMesh,
  type Material,
  Mesh,
  MeshBasicMaterial,
  MeshStandardMaterial,
  Object3D,
  PCFShadowMap,
  PerspectiveCamera,
  PlaneGeometry,
  PointLight,
  Scene,
  SphereGeometry,
  SRGBColorSpace,
  Vector3,
  WebGLRenderer,
  WebGLRenderTarget,
} from 'three';
import { BokehPass } from 'three/addons/postprocessing/BokehPass.js';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import type { ActorId, ActorState, Actors, LightState, RigState, SetFlags, SkyId } from './rig';
import { vfov } from './rig';

const D2R = Math.PI / 180;

const SKIES: Record<SkyId, { top: string; mid?: string; horizon: string; ground: string }> = {
  stage: { top: '#9fa3a8', horizon: '#d6d6d3', ground: '#807f7d' },
  day: { top: '#6f9fd6', horizon: '#dfe9f2', ground: '#8a8986' },
  white: { top: '#f4f4f2', horizon: '#f4f4f2', ground: '#cfcfcc' },
  dusk: { top: '#27365f', mid: '#b9624f', horizon: '#f4b56a', ground: '#6a5f5a' },
  night: { top: '#070b18', horizon: '#18223d', ground: '#2b2f3a' },
  black: { top: '#070707', horizon: '#0d0d0d', ground: '#3a3a39' },
};

const std = (color: string, roughness = 0.86) => new MeshStandardMaterial({ color, roughness, metalness: 0 });

interface Figure {
  root: Group;
  body: Group;
  legL: Group;
  legR: Group;
  armL: Group;
  armR: Group;
  shirt: MeshStandardMaterial;
}

const GEO = {
  box: new BoxGeometry(1, 1, 1),
  sphere: new SphereGeometry(1, 28, 18),
  hair: new SphereGeometry(1, 28, 14, 0, Math.PI * 2, 0, Math.PI * 0.54),
  leg: new CapsuleGeometry(0.078, 0.7, 6, 14),
  torso: new CapsuleGeometry(0.165, 0.26, 8, 18),
  arm: new CapsuleGeometry(0.05, 0.22, 6, 12),
  neck: new CylinderGeometry(0.047, 0.05, 0.1, 12),
  nose: new ConeGeometry(0.019, 0.05, 10),
};

function part(parent: Object3D, geo: Mesh['geometry'], m: Material, p: [number, number, number], s: [number, number, number] = [1, 1, 1]) {
  const mesh = new Mesh(geo, m);
  mesh.position.set(...p);
  mesh.scale.set(...s);
  mesh.castShadow = true;
  mesh.receiveShadow = true;
  parent.add(mesh);
  return mesh;
}

function makeFigure(shirtColor: string, skinColor: string, hairColor: string): Figure {
  const root = new Group();
  const body = new Group();
  root.add(body);
  const shirt = std(shirtColor);
  const skin = std(skinColor, 0.72);
  const hair = std(hairColor, 0.95);
  const pants = std('#4b4b4d');
  const dark = std('#1d1d1d', 0.6);

  const leg = (side: number) => {
    const g = new Group();
    g.position.set(side * 0.095, 0.92, 0);
    part(g, GEO.leg, pants, [0, -0.43, 0]);
    part(g, GEO.box, dark, [0, -0.885, 0.055], [0.1, 0.07, 0.26]);
    body.add(g);
    return g;
  };
  const arm = (side: number) => {
    const g = new Group();
    g.position.set(side * 0.24, 1.42, 0);
    g.rotation.z = side * 0.08;
    part(g, GEO.arm, shirt, [0, -0.15, 0]);
    part(g, GEO.arm, skin, [0, -0.43, 0], [0.86, 1, 0.86]);
    part(g, GEO.sphere, skin, [0, -0.62, 0], [0.05, 0.062, 0.04]);
    body.add(g);
    return g;
  };
  const legL = leg(-1);
  const legR = leg(1);
  part(body, GEO.torso, shirt, [0, 1.2, 0], [1.18, 1, 0.72]);
  part(body, GEO.neck, skin, [0, 1.5, 0]);
  const head = new Group();
  head.position.set(0, 1.64, 0);
  body.add(head);
  part(head, GEO.sphere, skin, [0, 0, 0], [0.112, 0.135, 0.12]);
  part(head, GEO.nose, skin, [0, -0.015, 0.122]).rotation.x = Math.PI / 2;
  part(head, GEO.sphere, dark, [-0.042, 0.018, 0.103], [0.013, 0.013, 0.008]);
  part(head, GEO.sphere, dark, [0.042, 0.018, 0.103], [0.013, 0.013, 0.008]);
  part(head, GEO.box, hair, [0, 0.047, 0.104], [0.15, 0.013, 0.03]);
  part(head, GEO.hair, hair, [0, 0.022, -0.012], [0.119, 0.14, 0.128]).rotation.x = -0.42;
  const armL = arm(-1);
  const armR = arm(1);
  return { root, body, legL, legR, armL, armR, shirt };
}

function rng(seed: number) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type Box = [x: number, y: number, z: number, sx: number, sy: number, sz: number];
function boxes(list: Box[], color: string, shadow = true): InstancedMesh {
  const mesh = new InstancedMesh(GEO.box, std(color), list.length);
  const o = new Object3D();
  list.forEach(([x, y, z, sx, sy, sz], i) => {
    o.position.set(x, y, z);
    o.scale.set(sx, sy, sz);
    o.updateMatrix();
    mesh.setMatrixAt(i, o.matrix);
  });
  mesh.castShadow = shadow;
  mesh.receiveShadow = true;
  return mesh;
}

const DistortShader = {
  uniforms: { tDiffuse: { value: null }, k: { value: 0 } },
  vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
  fragmentShader: `uniform sampler2D tDiffuse; uniform float k; varying vec2 vUv;
    void main(){
      vec2 p = vUv * 2.0 - 1.0;
      vec2 q = p * (1.0 + k * dot(p, p)) / (1.0 + k);
      vec2 uv = q * 0.5 + 0.5;
      float inside = step(0.0, uv.x) * step(uv.x, 1.0) * step(0.0, uv.y) * step(uv.y, 1.0);
      float vig = 1.0 - smoothstep(0.75, 1.45, length(p)) * k * 0.6;
      gl_FragColor = vec4(texture2D(tDiffuse, uv).rgb * inside * vig, 1.0);
    }`,
};

export interface Anchors {
  sun: { x: number; y: number; on: boolean };
  lamp: { x: number; y: number; on: boolean };
}

export class Stage {
  private renderer: WebGLRenderer;
  private scene = new Scene();
  private camera = new PerspectiveCamera(30, 16 / 9, 0.05, 420);
  private composer: EffectComposer;
  private bokeh: BokehPass;
  private distort: ShaderPass;
  /** @types/three declares the uniforms of BokehPass as a plain object. */
  private get bokehU() {
    return this.bokeh.uniforms as unknown as Record<'focus' | 'aperture' | 'maxblur' | 'aspect', { value: number }>;
  }
  private figures: Record<ActorId, Figure>;
  private mirrorTwin: Figure;
  private groups: Record<keyof Omit<SetFlags, 'twin'>, Object3D>;
  private key = new DirectionalLight('#ffffff', 3);
  private fill = new DirectionalLight('#ffffff', 1);
  private back = new DirectionalLight('#ffffff', 1);
  private hemi = new HemisphereLight('#ffffff', '#777777', 0.6);
  private lampLight = new PointLight('#ffb765', 0, 9, 1.6);
  private lampShade: MeshStandardMaterial;
  private lampGroup: Group;
  private sun: Mesh;
  private skyCache = new Map<SkyId, CanvasTexture>();
  private sky: SkyId | null = null;
  private ground: MeshStandardMaterial;
  private tmp = new Vector3();
  private aspect = 16 / 9;

  constructor(canvas: HTMLCanvasElement) {
    const r = new WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance' });
    r.outputColorSpace = SRGBColorSpace;
    r.toneMapping = ACESFilmicToneMapping;
    r.shadowMap.enabled = true;
    r.shadowMap.type = PCFShadowMap;
    this.renderer = r;

    const s = this.scene;
    s.fog = new Fog('#d6d6d3', 28, 190);

    // Ground + grid + T marks for the actors' positions
    this.ground = std('#807f7d', 1);
    const ground = new Mesh(new PlaneGeometry(600, 600), this.ground);
    ground.rotation.x = -Math.PI / 2;
    ground.receiveShadow = true;
    s.add(ground);
    const grid = new GridHelper(160, 160, '#6f6e6c', '#767573');
    grid.position.y = 0.004;
    (grid.material as Material).transparent = true;
    (grid.material as Material).opacity = 0.55;
    s.add(grid);
    const tape = new MeshBasicMaterial({ color: '#f3f3f2' });
    const mark = new Group();
    const bar = new Mesh(GEO.box, tape);
    bar.scale.set(0.3, 0.004, 0.045);
    bar.position.set(0, 0.006, 0.16);
    const stem = new Mesh(GEO.box, tape);
    stem.scale.set(0.045, 0.004, 0.24);
    stem.position.set(0, 0.006, 0.02);
    mark.add(bar, stem);
    s.add(mark);

    // Skyline: distant building blocks
    const rand = rng(7);
    const far: Box[] = [];
    for (let i = 0; i < 90; i++) {
      const a = rand() * Math.PI * 2;
      const d = 42 + rand() * 70;
      const h = 4 + rand() * rand() * 30;
      far.push([Math.sin(a) * d, h / 2, Math.cos(a) * d, 5 + rand() * 8, h, 5 + rand() * 8]);
    }
    s.add(boxes(far, '#8d8c89', false));

    // Set pieces switched on and off per shot
    const colonnade: Box[] = [];
    for (let x = -27; x <= 27; x += 3) colonnade.push([x, 2.5, -4, 0.5, 5, 0.5]);
    colonnade.push([0, 5.15, -4, 55, 0.3, 0.6]);

    const corridor = new Group();
    const cols: Box[] = [];
    for (let z = -52; z <= 14; z += 2.6) {
      cols.push([-2.3, 2.1, z, 0.42, 4.2, 0.42], [2.3, 2.1, z, 0.42, 4.2, 0.42], [0, 4.35, z, 5.02, 0.3, 0.42]);
    }
    corridor.add(boxes(cols, '#9a9996'));
    const runner = new Mesh(GEO.box, std('#8f8e8b', 1));
    runner.scale.set(3.4, 0.01, 70);
    runner.position.set(0, 0.006, -19);
    runner.receiveShadow = true;
    corridor.add(runner);

    const arch = boxes(
      [
        [-2.9, 2.3, 2.4, 4.3, 4.6, 0.25],
        [2.9, 2.3, 2.4, 4.3, 4.6, 0.25],
        [0, 3.5, 2.4, 1.5, 2.2, 0.25],
      ],
      '#5f5e5c',
    );

    const posts: Box[] = [];
    for (let x = -22; x <= 22; x += 2.5) posts.push([x + 0.6, 1.6, 2.9, 0.13, 3.2, 0.13]);

    const table = new Group();
    table.add(
      boxes(
        [
          [0.78, 0.76, 0.3, 0.62, 0.04, 0.62],
          [0.52, 0.37, 0.04, 0.04, 0.74, 0.04],
          [1.04, 0.37, 0.04, 0.04, 0.74, 0.04],
          [0.52, 0.37, 0.56, 0.04, 0.74, 0.04],
          [1.04, 0.37, 0.56, 0.04, 0.74, 0.04],
        ],
        '#6b5a4c',
      ),
    );
    const brass = new MeshStandardMaterial({ color: '#e0a32e', roughness: 0.32, metalness: 0.75 });
    const watch = new Mesh(new CylinderGeometry(0.045, 0.045, 0.014, 40), brass);
    watch.position.set(0.74, 0.789, 0.34);
    watch.castShadow = true;
    const face = new Mesh(new CylinderGeometry(0.037, 0.037, 0.016, 40), std('#f3f3f2', 0.4));
    face.position.copy(watch.position);
    const hand = new Mesh(GEO.box, std('#1d1d1d'));
    hand.scale.set(0.004, 0.002, 0.03);
    hand.position.set(0.74, 0.798, 0.328);
    const crown = new Mesh(GEO.sphere, brass);
    crown.scale.setScalar(0.009);
    crown.position.set(0.74, 0.789, 0.29);
    const cup = new Mesh(new CylinderGeometry(0.04, 0.032, 0.09, 24), std('#c15a63', 0.5));
    cup.position.set(0.93, 0.825, 0.2);
    cup.castShadow = true;
    table.add(watch, face, hand, crown, cup);

    const trunk = boxes(
      [
        [-0.78, 0.62, 1.05, 0.2, 0.7, 1.5],
        [0.78, 0.62, 1.05, 0.2, 0.7, 1.5],
        [0, 0.5, 0.42, 1.76, 0.42, 0.12],
        [0, 0.62, 1.78, 1.76, 0.7, 0.12],
      ],
      '#141414',
    );

    const mirror = new Group();
    mirror.add(
      boxes(
        [
          [-2.1, 1.7, -1.2, 3.0, 3.4, 0.12],
          [2.1, 1.7, -1.2, 3.0, 3.4, 0.12],
          [0, 0.36, -1.2, 1.2, 0.72, 0.12],
          [0, 2.9, -1.2, 1.2, 1.0, 0.12],
          [0, 1.7, -7.5, 14, 6, 0.2],
        ],
        '#6a6966',
      ),
      boxes(
        [
          [-0.62, 1.56, -1.13, 0.05, 1.74, 0.05],
          [0.62, 1.56, -1.13, 0.05, 1.74, 0.05],
          [0, 0.71, -1.13, 1.29, 0.05, 0.05],
          [0, 2.41, -1.13, 1.29, 0.05, 0.05],
        ],
        '#e0a32e',
      ),
    );
    this.mirrorTwin = makeFigure('#d67e2c', '#c29682', '#3a2a22');
    mirror.add(this.mirrorTwin.root);

    const bokehLights = new Group();
    const dots = new InstancedMesh(GEO.sphere, new MeshBasicMaterial({ toneMapped: false }), 90);
    const o = new Object3D();
    const tint = new Color();
    const palette = ['#ffd9a0', '#ffe9c7', '#ff9d6e', '#9fd0ff', '#fff3d6'];
    for (let i = 0; i < 90; i++) {
      o.position.set(-11 + rand() * 22, 0.4 + rand() * 4.4, -8 - rand() * 9);
      o.scale.setScalar(0.035 + rand() * 0.035);
      o.updateMatrix();
      dots.setMatrixAt(i, o.matrix);
      dots.setColorAt(i, tint.set(palette[i % palette.length]).multiplyScalar(2.2));
    }
    bokehLights.add(dots);

    const debris: Box[] = [];
    for (let i = 0; i < 46; i++) {
      const a = rand() * Math.PI * 2;
      const d = 0.6 + rand() * 1.9;
      const sz = 0.03 + rand() * 0.06;
      debris.push([Math.sin(a) * d, 0.3 + rand() * 2.1, Math.cos(a) * d, sz, sz, sz]);
    }

    this.groups = {
      colonnade: boxes(colonnade, '#a3a29f'),
      corridor,
      arch,
      posts: boxes(posts, '#4d4c4b'),
      table,
      trunk,
      mirror,
      bokehLights,
      debris: boxes(debris, '#e7c71f'),
    };
    for (const g of Object.values(this.groups)) s.add(g);

    // Desk lamp (practical)
    const lamp = new Group();
    lamp.position.set(-0.95, 0, -0.7);
    part(lamp, new CylinderGeometry(0.018, 0.018, 1.45, 10), std('#2a2a2a', 0.5), [0, 0.725, 0]);
    part(lamp, new CylinderGeometry(0.16, 0.16, 0.03, 20), std('#2a2a2a', 0.5), [0, 0.015, 0]);
    this.lampShade = new MeshStandardMaterial({ color: '#e9dcc3', roughness: 0.9, emissive: '#ffb765', emissiveIntensity: 0 });
    const shade = new Mesh(new CylinderGeometry(0.13, 0.2, 0.26, 24, 1, true), this.lampShade);
    shade.position.set(0, 1.55, 0);
    lamp.add(shade);
    this.lampLight.position.set(0, 1.52, 0);
    lamp.add(this.lampLight);
    this.lampGroup = lamp;
    s.add(lamp);

    // Actors
    this.figures = {
      A: makeFigure('#d67e2c', '#c29682', '#3a2a22'),
      B: makeFigure('#505ba6', '#b98a72', '#1f1f1f'),
      C: makeFigure('#576c43', '#c9a48c', '#5b3d2b'),
    };
    for (const f of Object.values(this.figures)) s.add(f.root);

    // Lights
    const k = this.key;
    k.castShadow = true;
    k.shadow.mapSize.set(2048, 2048);
    k.shadow.camera.left = -10;
    k.shadow.camera.right = 10;
    k.shadow.camera.top = 10;
    k.shadow.camera.bottom = -10;
    k.shadow.camera.near = 1;
    k.shadow.camera.far = 60;
    k.shadow.bias = -0.0004;
    k.shadow.normalBias = 0.03;
    k.target.position.set(0, 1.2, 0);
    s.add(k, k.target, this.fill, this.fill.target, this.back, this.back.target, this.hemi);
    this.fill.target.position.set(0, 1.2, 0);
    this.back.target.position.set(0, 1.2, 0);

    this.sun = new Mesh(GEO.sphere, new MeshBasicMaterial({ color: '#fff3d8', fog: false, toneMapped: false }));
    this.sun.scale.setScalar(7);
    s.add(this.sun);

    // Post: DoF + barrel distortion + tone mapping
    const target = new WebGLRenderTarget(2, 2, { type: HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(r, target);
    this.composer.addPass(new RenderPass(s, this.camera));
    this.bokeh = new BokehPass(s, this.camera, { focus: 3, aperture: 0.002, maxblur: 0.012 });
    this.bokeh.enabled = false;
    this.composer.addPass(this.bokeh);
    this.distort = new ShaderPass(DistortShader);
    this.distort.enabled = false;
    this.composer.addPass(this.distort);
    this.composer.addPass(new OutputPass());
  }

  setSize(w: number, h: number, dpr: number) {
    const ratio = Math.min(dpr, 2);
    this.renderer.setPixelRatio(ratio);
    this.renderer.setSize(w, h, false);
    this.composer.setPixelRatio(ratio);
    this.composer.setSize(w, h);
    this.aspect = w / h;
    this.camera.aspect = this.aspect;
    this.bokehU.aspect.value = this.aspect;
  }

  setSets(flags: SetFlags = {}) {
    const g = this.groups;
    const solo = flags.corridor || flags.mirror;
    g.colonnade.visible = flags.colonnade ?? !solo;
    g.corridor.visible = !!flags.corridor;
    g.arch.visible = !!flags.arch;
    g.posts.visible = !!flags.posts;
    g.table.visible = !!flags.table;
    g.trunk.visible = !!flags.trunk;
    g.mirror.visible = !!flags.mirror;
    g.bokehLights.visible = !!flags.bokehLights;
    g.debris.visible = !!flags.debris;
    this.figures.B.shirt.color.set(flags.twin ? '#d67e2c' : '#505ba6');
  }

  private skyTexture(id: SkyId) {
    let tex = this.skyCache.get(id);
    if (!tex) {
      const c = document.createElement('canvas');
      c.width = 4;
      c.height = 256;
      const ctx = c.getContext('2d');
      if (ctx) {
        const sky = SKIES[id];
        const grad = ctx.createLinearGradient(0, 0, 0, 256);
        grad.addColorStop(0, sky.top);
        if (sky.mid) grad.addColorStop(0.48, sky.mid);
        grad.addColorStop(0.62, sky.horizon);
        grad.addColorStop(1, sky.horizon);
        ctx.fillStyle = grad;
        ctx.fillRect(0, 0, 4, 256);
      }
      tex = new CanvasTexture(c);
      tex.colorSpace = SRGBColorSpace;
      this.skyCache.set(id, tex);
    }
    return tex;
  }

  private aim(light: DirectionalLight, az: number, el: number, target: Vector3) {
    const a = az * D2R;
    const e = el * D2R;
    light.position.set(target.x + 14 * Math.sin(a) * Math.cos(e), target.y + 14 * Math.sin(e), target.z + 14 * Math.cos(a) * Math.cos(e));
  }

  private setLight(l: LightState) {
    if (this.sky !== l.sky) {
      this.sky = l.sky;
      const sky = SKIES[l.sky];
      this.scene.background = this.skyTexture(l.sky);
      (this.scene.fog as Fog).color.set(sky.horizon);
      this.ground.color.set(sky.ground);
      this.hemi.color.set(sky.top).lerp(new Color('#ffffff'), 0.55);
      this.hemi.groundColor.set(sky.ground);
    }
    const t = this.key.target.position;
    this.aim(this.key, l.key.az, l.key.el, t);
    this.key.intensity = l.key.i * 3.4;
    this.key.color.set(l.key.color ?? '#fff6ea');
    this.key.shadow.radius = l.key.soft ?? 2.5;
    this.aim(this.fill, l.fill.az, l.fill.el, t);
    this.fill.intensity = l.fill.i * 3.4;
    this.fill.color.set(l.fill.color ?? '#eaf1ff');
    this.aim(this.back, l.back.az, l.back.el, t);
    this.back.intensity = l.back.i * 3.4;
    this.back.color.set(l.back.color ?? '#ffffff');
    this.hemi.intensity = l.ambient * 1.6;
    const lamp = l.lamp ?? 0;
    this.lampGroup.visible = lamp > 0;
    this.lampLight.intensity = lamp * 9;
    this.lampShade.emissiveIntensity = lamp * 2.2;
    this.sun.visible = !!l.sun;
    if (l.sun) this.sun.position.copy(this.key.position).sub(t).normalize().multiplyScalar(260).add(t);
    this.renderer.toneMappingExposure = l.exposure ?? 1;
  }

  private pose(f: Figure, s: ActorState | undefined, time: number, fallback: boolean) {
    if (!s) {
      f.root.visible = fallback;
      if (!fallback) return;
    }
    const a: ActorState = s ?? { x: 0, z: 0, ry: 0 };
    f.root.visible = a.show !== false;
    f.root.position.set(a.x, 0, a.z);
    f.root.rotation.y = a.ry;
    const lift = a.lift ?? 0;
    if (a.walk !== undefined) {
      const sw = Math.sin(a.walk);
      f.legL.rotation.x = sw * 0.55;
      f.legR.rotation.x = -sw * 0.55;
      f.armL.rotation.x = -sw * 0.42;
      f.armR.rotation.x = sw * 0.42;
      f.body.position.y = Math.abs(Math.cos(a.walk)) * 0.02 + lift;
    } else {
      const idle = Math.sin(time * 1.2 + a.x * 3) * 0.035;
      f.legL.rotation.x = lift ? -0.5 : 0;
      f.legR.rotation.x = lift ? 0.35 : 0;
      f.armL.rotation.x = lift ? -0.9 : idle;
      f.armR.rotation.x = lift ? 0.7 : -idle;
      f.body.position.y = lift;
    }
    f.body.rotation.x = -(a.lean ?? 0);
  }

  render(rig: RigState, actors: Actors, light: LightState, time: number): Anchors {
    this.setLight(light);
    this.pose(this.figures.A, actors.A, time, true);
    this.pose(this.figures.B, actors.B, time, false);
    this.pose(this.figures.C, actors.C, time, false);
    if (this.groups.mirror.visible) {
      const a = actors.A ?? { x: 0, z: 0, ry: 0 };
      this.pose(this.mirrorTwin, { ...a, z: -2.4 - a.z, ry: Math.PI - a.ry }, time, true);
    }

    const cam = this.camera;
    cam.fov = vfov(rig.lens);
    cam.position.set(...rig.pos);
    const dx = rig.look[0] - rig.pos[0];
    const dy = rig.look[1] - rig.pos[1];
    const dz = rig.look[2] - rig.pos[2];
    const steep = Math.abs(dy) > 0.985 * Math.hypot(dx, dy, dz);
    cam.up.set(0, steep ? 0 : 1, steep ? -1 : 0);
    cam.lookAt(rig.look[0], rig.look[1], rig.look[2]);
    if (rig.roll) cam.rotateZ(rig.roll * D2R);
    cam.updateProjectionMatrix();

    const dof = rig.aperture !== undefined;
    this.bokeh.enabled = dof;
    if (dof) {
      const focus = rig.focus ?? Math.hypot(dx, dy, dz);
      const f = rig.lens / 1000;
      const u = this.bokehU;
      u.focus.value = focus;
      u.aperture.value = Math.min(0.02, (f * f) / ((rig.aperture ?? 2.8) * focus * focus * 0.02025) / 5);
      u.maxblur.value = 0.011;
    }
    const k = rig.distort ?? 0;
    this.distort.enabled = k > 0;
    if (k > 0) this.distort.uniforms.k.value = k;

    this.composer.render();
    return { sun: this.project(this.sun.position, this.sun.visible), lamp: this.project(this.lampLight.getWorldPosition(this.tmp), this.lampLight.intensity > 0) };
  }

  private project(p: Vector3, on: boolean) {
    const v = this.tmp.copy(p).project(this.camera);
    return { x: (v.x + 1) / 2, y: (1 - v.y) / 2, on: on && v.z < 1 && Math.abs(v.x) < 1.6 && Math.abs(v.y) < 1.6 };
  }

  dispose() {
    this.scene.traverse((o) => {
      const m = o as Mesh;
      if (m.isMesh) {
        if (!Object.values(GEO).includes(m.geometry as never)) m.geometry.dispose();
        for (const mat of Array.isArray(m.material) ? m.material : [m.material]) mat.dispose();
      }
    });
    for (const t of this.skyCache.values()) t.dispose();
    this.composer.dispose();
    this.renderer.dispose();
    // dispose() frees the buffers but not the context, which outlives the page it was made for. A browser
    // allows about 16 and past that kills the oldest, so give it back. Only once the canvas has left the
    // page: a canvas never gets a second context, and a hot reload in dev goes on with the same canvas.
    if (!this.renderer.domElement.isConnected) this.renderer.forceContextLoss();
  }
}
