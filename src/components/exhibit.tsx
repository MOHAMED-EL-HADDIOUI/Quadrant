import { useEffect, useRef, useState } from "react";
import { COPY, LANGS, type Lang } from "@/lib/copy";

type Chip = "all" | "cpu" | "gpu" | "tpu" | "npu";
type Work = "general" | "matmul" | "neural" | "image";
type RGB = [number, number, number];

const ROW_X = { cpu: -6.4, gpu: -1.55, tpu: 3.15, npu: 6.85 };
const GRID_SLOT: Record<Exclude<Chip, "all">, { x: number; z: number }> = {
  cpu: { x: -2.7, z: -2.55 },
  gpu: { x: 2.7, z: -2.55 },
  tpu: { x: -2.7, z: 2.7 },
  npu: { x: 2.7, z: 2.7 },
};
const CYCLE = 6.4;

const CREAM: RGB = [0.94, 0.91, 0.84];
const METAL: RGB = [0.18, 0.19, 0.22];
const CPU: RGB = [0.9, 0.63, 0.29];
const GPU: RGB = [0.24, 0.78, 0.84];
const TPU: RGB = [0.36, 0.87, 0.63];
const NPU: RGB = [1, 0.42, 0.29];

type Metric = "debit" | "reponse" | "energie" | "souplesse";

const SCORES: Record<Work, Record<Metric, Record<Exclude<Chip, "all">, number>>> = {
  general: {
    debit: { cpu: 46, gpu: 18, tpu: 4, npu: 4 },
    reponse: { cpu: 90, gpu: 28, tpu: 8, npu: 8 },
    energie: { cpu: 62, gpu: 22, tpu: 10, npu: 14 },
    souplesse: { cpu: 96, gpu: 36, tpu: 8, npu: 6 },
  },
  matmul: {
    debit: { cpu: 14, gpu: 84, tpu: 98, npu: 42 },
    reponse: { cpu: 26, gpu: 72, tpu: 90, npu: 50 },
    energie: { cpu: 22, gpu: 46, tpu: 84, npu: 80 },
    souplesse: { cpu: 70, gpu: 40, tpu: 12, npu: 10 },
  },
  neural: {
    debit: { cpu: 12, gpu: 88, tpu: 97, npu: 68 },
    reponse: { cpu: 20, gpu: 74, tpu: 86, npu: 94 },
    energie: { cpu: 18, gpu: 40, tpu: 78, npu: 96 },
    souplesse: { cpu: 64, gpu: 44, tpu: 16, npu: 14 },
  },
  image: {
    debit: { cpu: 18, gpu: 98, tpu: 44, npu: 66 },
    reponse: { cpu: 24, gpu: 86, tpu: 40, npu: 90 },
    energie: { cpu: 26, gpu: 38, tpu: 58, npu: 92 },
    souplesse: { cpu: 72, gpu: 50, tpu: 12, npu: 16 },
  },
};

const OPS: Record<Work, Record<Exclude<Chip, "all">, number>> = {
  general: { cpu: 8, gpu: 12, tpu: 0, npu: 0 },
  matmul: { cpu: 2, gpu: 144, tpu: 100, npu: 16 },
  neural: { cpu: 2, gpu: 144, tpu: 100, npu: 25 },
  image: { cpu: 4, gpu: 144, tpu: 24, npu: 25 },
};

const ACT: Record<Work, Record<Exclude<Chip, "all">, number>> = {
  general: { cpu: 1, gpu: 0.28, tpu: 0.05, npu: 0.04 },
  matmul: { cpu: 0.32, gpu: 0.92, tpu: 1, npu: 0.4 },
  neural: { cpu: 0.28, gpu: 0.94, tpu: 1, npu: 0.96 },
  image: { cpu: 0.38, gpu: 1, tpu: 0.38, npu: 0.78 },
};

function phaseOf(t: number) {
  const u = (t % CYCLE) / CYCLE;
  const step = Math.min(3, Math.floor(u * 4));
  const su = u * 4 - step;
  return { step, su };
}

const MAX = 2400;
const STRIDE = 10;
const data = new Float32Array(MAX * STRIDE);
let cursor = 0;
let originX = 0;
let originZ = 0;

function push(x: number, y: number, z: number, sx: number, sy: number, sz: number, col: RGB, glow: number, dim: number) {
  if (cursor >= MAX) return;
  const i = cursor * STRIDE;
  data[i] = x + originX;
  data[i + 1] = y;
  data[i + 2] = z + originZ;
  data[i + 3] = sx;
  data[i + 4] = sy;
  data[i + 5] = sz;
  data[i + 6] = col[0] * dim;
  data[i + 7] = col[1] * dim;
  data[i + 8] = col[2] * dim;
  data[i + 9] = glow * dim;
  cursor++;
}

function clamp01(v: number) {
  return Math.max(0, Math.min(1, v));
}

function drawCPU(t: number, act: number, dim: number, work: Work) {
  const ox = ROW_X.cpu;
  push(ox, -0.2, 0, 3.5, 0.12, 2.3, METAL, 0.03, dim);
  push(ox, -0.1, 1.18, 3.5, 0.08, 0.07, CPU, 0.45 * Math.max(act, 0.2), dim);
  push(ox - 2.15, 0.48, 0.05, 0.34, 1.05, 0.72, CPU, 0.08 + act * 0.1, dim);

  const busyCap = 0.2 + act * 0.72;
  for (let i = 0; i < 8; i++) {
    const c = i % 4;
    const r = (i / 4) | 0;
    const x = ox - 1.15 + c * 0.78;
    const z = -0.5 + r * 1.0;
    const phase = (t * (0.45 + act) + i * 0.31) % 1;
    const busy = phase < busyCap;
    const stage = busy ? Math.min(3, Math.floor((phase / busyCap) * 4)) : -1;
    push(x, 0.24, z, 0.52, 0.44, 0.52, busy ? CPU : METAL, busy ? 0.16 + act * 0.55 : 0.04, dim);
    for (let s = 0; s < 4; s++) {
      push(x - 0.16 + s * 0.108, 0.54, z, 0.07, 0.08, 0.07, CPU, s === stage ? 1 : 0.07, dim);
    }
  }

  const queue = work === "general" ? 3 : work === "image" ? 6 : 9;
  for (let q = 0; q < queue; q++) {
    const y = 0.32 + Math.sin(t * 1.6 + q) * 0.03;
    push(ox - 2.55 - q * 0.2, y, 0.2 * Math.sin(q * 1.7), 0.12, 0.12, 0.12, CREAM, 0.35, dim);
  }

  const { step, su } = phaseOf(t);
  const coreX = ox - 1.15 + 0.78;
  const coreZ = -0.5;
  let hx = ox - 2.5;
  let hy = 0.55;
  let hz = 0.2;
  if (step === 0) {
    hx = ox - 2.6 + su * (coreX - (ox - 2.6));
    hz = 0.2 + su * (coreZ - 0.2);
    hy = 0.48 + Math.sin(su * Math.PI) * 0.28;
  } else if (step === 1 || step === 2) {
    const a = (step === 1 ? su : 1 + su) * Math.PI;
    hx = coreX + Math.cos(a) * 0.2;
    hz = coreZ + Math.sin(a) * 0.2;
    hy = 0.66;
  } else {
    hx = coreX + su * 2.15;
    hz = coreZ * (1 - su);
    hy = 0.5;
  }
  push(hx, hy, hz, 0.2, 0.2, 0.2, CREAM, 1, dim);
}

function drawGPU(t: number, act: number, dim: number, work: Work) {
  const ox = ROW_X.gpu;
  const cols = 16;
  const rows = 9;
  const gap = 0.23;
  const w = (cols - 1) * gap;
  const d = (rows - 1) * gap;
  push(ox, -0.2, 0.05, w + 0.7, 0.1, d + 0.6, METAL, 0.03, dim);
  push(ox, -0.1, d * 0.5 + 0.38, w + 0.7, 0.07, 0.06, GPU, 0.5 * Math.max(act, 0.15), dim);
  push(ox, -0.02, -d * 0.5 - 0.48, w + 0.35, 0.18, 0.36, GPU, 0.08, dim);

  const diverge = work === "general";
  const wave = (t * (0.28 + act)) % 1;
  for (let j = 0; j < rows; j++) {
    for (let i = 0; i < cols; i++) {
      const x = ox - w / 2 + i * gap;
      const z = -d / 2 + j * gap;
      let hot: number;
      if (diverge) {
        hot = (0.5 + 0.5 * Math.sin(t * 3.2 + i * 0.85 + j * 1.4)) * 0.28;
        if ((i * 3 + j) % 7 === Math.floor(t * 1.4) % 7) hot *= 0.12;
      } else {
        const along = (j / rows + i / cols) * 0.5;
        const band = 1 - clamp01(Math.abs(along - wave) * 7);
        const pulse = 0.45 + 0.55 * Math.sin(t * 6.5);
        hot = (0.18 + band * pulse) * (0.35 + act * 0.65);
      }
      push(x, 0.04 + hot * 0.16, z, 0.11, 0.1 + hot * 0.1, 0.11, GPU, 0.04 + hot, dim);
    }
  }

  const { step, su } = phaseOf(t);
  if (step === 0) {
    const n = 8;
    for (let k = 0; k < n; k++) {
      const ang = (k / n) * Math.PI * 2;
      const rad = su * (diverge ? 0.45 : 1.25);
      push(ox + Math.cos(ang) * rad * (1 - su * 0.2) - (1 - su) * 0.2, 0.62 - su * 0.2, Math.sin(ang) * rad * 0.62, 0.12, 0.12, 0.12, CREAM, 0.9, dim);
    }
  } else if (diverge) {
    for (let k = 0; k < 8; k++) {
      const stalled = k % 2 === 0;
      const x = ox - 0.9 + k * 0.24;
      const y = stalled ? 0.22 : 0.4 + Math.sin(t * 5 + k) * 0.05;
      push(x, y, (k - 4) * 0.08, 0.12, 0.12, 0.12, CREAM, stalled ? 0.15 : 0.75, dim);
    }
  } else if (step === 1 || step === 2) {
    for (let k = 0; k < 12; k++) {
      const i = 2 + (k % 6);
      const j = 1 + Math.floor(k / 6) * 3;
      push(ox - w / 2 + i * gap, 0.36, -d / 2 + j * gap, 0.13, 0.13, 0.13, CREAM, 0.9, dim);
    }
  } else {
    for (let k = 0; k < 8; k++) {
      const start = ox - 0.7 + (k - 3.5) * 0.22;
      const end = ox + w * 0.42;
      push(start + (end - start) * su, 0.42, (k - 3.5) * 0.1 * (1 - su), 0.12, 0.12, 0.12, CREAM, 0.85, dim);
    }
  }
}

function drawTPU(t: number, act: number, dim: number) {
  const ox = ROW_X.tpu;
  const n = 10;
  const gap = 0.26;
  const w = (n - 1) * gap;
  push(ox, -0.2, 0, w + 0.85, 0.1, w + 0.85, METAL, 0.03, dim);
  push(ox, -0.1, w * 0.5 + 0.4, w + 0.85, 0.07, 0.06, TPU, 0.4 * Math.max(act, 0.08), dim);

  const period = n + 5;
  const clock = t * (0.7 + act * 2.6);
  const phase = clock % period;
  for (let r = 0; r < n; r++) {
    for (let c = 0; c < n; c++) {
      const x = ox - w / 2 + c * gap;
      const z = -w / 2 + r * gap;
      const dist = Math.abs(phase - (r + c));
      const hot = act < 0.12 ? 0.03 : Math.max(0, 1 - dist * 0.9) * act;
      push(x, 0.05 + hot * 0.18, z, 0.16, 0.16, 0.16, TPU, 0.05 + hot, dim);
    }
  }

  if (act > 0.2) {
    for (let r = 0; r < n; r++) {
      if (phase < r + 0.8) {
        const z = -w / 2 + r * gap;
        push(ox - w / 2 - 0.4, 0.32, z, 0.1, 0.1, 0.1, CREAM, 0.75 * act, dim);
      }
    }
    for (let c = 0; c < n; c++) {
      const outT = phase - ((n - 1) + c);
      if (outT > 0 && outT < 2.4) {
        push(ox - w / 2 + c * gap, 0.24, w / 2 + 0.22 + outT * 0.16, 0.1, 0.1, 0.1, CREAM, 0.9 * act, dim);
      }
    }
  } else {
    const { su } = phaseOf(t);
    push(ox - w / 2 - 0.45 + su * (w + 0.8), 0.4, 0, 0.16, 0.16, 0.16, CREAM, 0.45, dim);
  }
}

function drawNPU(t: number, act: number, dim: number) {
  const ox = ROW_X.npu;
  push(ox, -0.2, 0, 2.35, 0.1, 2.5, METAL, 0.03, dim);
  push(ox, -0.1, 1.28, 2.35, 0.07, 0.06, NPU, 0.35 * Math.max(act, 0.06), dim);
  const filament = 0.16 + act * 0.28;
  push(ox, -0.34, 0, 1.55, 0.045, 0.07, NPU, filament, dim);

  const layers = 4;
  const flow = (t * (0.22 + act * 0.55)) % 1;
  const active = Math.min(layers - 1, Math.floor(flow * layers));
  for (let L = 0; L < layers; L++) {
    const z = -0.9 + L * 0.55;
    const n = L === 0 ? 5 : 4;
    const span = 1.2;
    for (let j = 0; j < n; j++) {
      for (let i = 0; i < n; i++) {
        const x = ox - span / 2 + ((i + 0.5) * span) / n;
        const y = 0.14 + j * 0.2;
        const raw = ((i * 3 + j * 5 + L * 2) % 7) / 6;
        const q = Math.round(raw * 3) / 3;
        const on = (L === active ? 1 : 0.22) * act;
        push(x, y, z, 0.14, 0.12, 0.1, NPU, 0.05 + q * on, dim);
      }
    }
  }

  const { step, su } = phaseOf(t);
  const z = -1.25 + ((step + su) / 4) * 2.5;
  const snapped = act > 0.3 && step > 0;
  const s = snapped ? 0.15 : 0.22;
  const y = 1.05 - (snapped ? 0.15 : 0);
  push(ox, y, z, s, s, s, CREAM, act > 0.15 ? 1 : 0.4, dim);
}

function buildScene(t: number, chip: Chip, work: Work, grid: boolean) {
  cursor = 0;
  originX = 0;
  originZ = 0;
  push(0.1, -0.48, grid ? 0.1 : 0, grid ? 13 : 20, 0.05, grid ? 13 : 9, [0.1, 0.105, 0.12], 0, 1);
  const ids = ["cpu", "gpu", "tpu", "npu"] as const;
  for (const id of ids) {
    const dim = chip === "all" || chip === id ? 1 : 0.22;
    const act = ACT[work][id];
    const rowX = ROW_X[id];
    const slot = grid ? GRID_SLOT[id] : { x: rowX, z: 0 };
    originX = slot.x - rowX;
    originZ = slot.z;
    if (id === "cpu") drawCPU(t, act, dim, work);
    else if (id === "gpu") drawGPU(t, act, dim, work);
    else if (id === "tpu") drawTPU(t, act, dim);
    else drawNPU(t, act, dim);
  }
  originX = 0;
  originZ = 0;
  return cursor;
}

function perspective(fovy: number, aspect: number, near: number, far: number) {
  const f = 1 / Math.tan(fovy / 2);
  const nf = 1 / (near - far);
  const out = new Float32Array(16);
  out[0] = f / aspect;
  out[5] = f;
  out[10] = (far + near) * nf;
  out[11] = -1;
  out[14] = 2 * far * near * nf;
  return out;
}

function lookAt(eye: number[], target: number[], up: number[]) {
  let zx = eye[0] - target[0];
  let zy = eye[1] - target[1];
  let zz = eye[2] - target[2];
  let len = Math.hypot(zx, zy, zz) || 1;
  zx /= len;
  zy /= len;
  zz /= len;
  let xx = up[1] * zz - up[2] * zy;
  let xy = up[2] * zx - up[0] * zz;
  let xz = up[0] * zy - up[1] * zx;
  len = Math.hypot(xx, xy, xz);
  if (!len) {
    xx = 0;
    xy = 0;
    xz = 0;
  } else {
    xx /= len;
    xy /= len;
    xz /= len;
  }
  let yx = zy * xz - zz * xy;
  let yy = zz * xx - zx * xz;
  let yz = zx * xy - zy * xx;
  len = Math.hypot(yx, yy, yz);
  if (!len) {
    yx = 0;
    yy = 0;
    yz = 0;
  } else {
    yx /= len;
    yy /= len;
    yz /= len;
  }
  const out = new Float32Array(16);
  out[0] = xx;
  out[1] = yx;
  out[2] = zx;
  out[4] = xy;
  out[5] = yy;
  out[6] = zy;
  out[8] = xz;
  out[9] = yz;
  out[10] = zz;
  out[12] = -(xx * eye[0] + xy * eye[1] + xz * eye[2]);
  out[13] = -(yx * eye[0] + yy * eye[1] + yz * eye[2]);
  out[14] = -(zx * eye[0] + zy * eye[1] + zz * eye[2]);
  out[15] = 1;
  return out;
}

function multiply(a: Float32Array, b: Float32Array) {
  const o = new Float32Array(16);
  for (let c = 0; c < 4; c++) {
    for (let r = 0; r < 4; r++) {
      o[c * 4 + r] =
        a[r] * b[c * 4] + a[4 + r] * b[c * 4 + 1] + a[8 + r] * b[c * 4 + 2] + a[12 + r] * b[c * 4 + 3];
    }
  }
  return o;
}

const FOCUS: Record<Exclude<Chip, "all">, { dist: number; yaw: number; pitch: number; ty: number }> = {
  cpu: { dist: 6.6, yaw: 0.7, pitch: 0.42, ty: 0.45 },
  gpu: { dist: 7.6, yaw: 0.5, pitch: 0.62, ty: 0.3 },
  tpu: { dist: 6.8, yaw: 0.72, pitch: 0.58, ty: 0.4 },
  npu: { dist: 5.8, yaw: 0.58, pitch: 0.48, ty: 0.45 },
};

function fitDist(halfW: number, halfH: number, aspect: number) {
  const t = Math.tan(0.36);
  return Math.max(halfW / (t * Math.max(aspect, 0.35)), halfH / t);
}

function rigFor(chip: Chip, aspect: number) {
  const grid = aspect < 1.15;
  if (chip === "all") {
    return {
      grid,
      target: (grid ? [0, 0.45, 0.1] : [0.25, 0.35, 0]) as [number, number, number],
      dist: grid ? fitDist(5.6, 4.8, aspect) : fitDist(8.7, 2.6, aspect),
      yaw: grid ? 0.32 : 0.42,
      pitch: grid ? 0.78 : 0.56,
    };
  }
  const rowX = ROW_X[chip];
  const slot = grid ? GRID_SLOT[chip] : { x: rowX, z: 0 };
  const focus = FOCUS[chip];
  return {
    grid,
    target: [slot.x, focus.ty, slot.z] as [number, number, number],
    dist: focus.dist,
    yaw: focus.yaw,
    pitch: focus.pitch,
  };
}

const VS = `#version 300 es
layout(location=0) in vec3 aPos;
layout(location=1) in vec3 aNrm;
layout(location=2) in vec3 iPos;
layout(location=3) in vec3 iScale;
layout(location=4) in vec3 iColor;
layout(location=5) in float iGlow;
uniform mat4 uVP;
out vec3 vN;
out vec3 vWorld;
out vec3 vColor;
out float vGlow;
void main() {
  vec3 world = aPos * iScale + iPos;
  vWorld = world;
  vN = normalize(aNrm / max(iScale, vec3(0.0001)));
  vColor = iColor;
  vGlow = iGlow;
  gl_Position = uVP * vec4(world, 1.0);
}`;

const FS = `#version 300 es
precision highp float;
in vec3 vN;
in vec3 vWorld;
in vec3 vColor;
in float vGlow;
uniform vec3 uCam;
uniform vec3 uBg;
out vec4 frag;
void main() {
  vec3 n = normalize(vN);
  vec3 V = normalize(uCam - vWorld);
  vec3 L = normalize(vec3(0.32, 0.86, 0.42));
  vec3 L2 = normalize(vec3(-0.55, 0.25, -0.35));
  float diff = max(dot(n, L), 0.0);
  float fill = max(dot(n, L2), 0.0);
  float rim = pow(1.0 - max(dot(n, V), 0.0), 2.0);
  vec3 col = vColor * (0.22 + diff * 0.82 + fill * 0.2) + vColor * rim * 0.28;
  col += vColor * vGlow * 0.9;
  col += vec3(1.0) * vGlow * vGlow * 0.12;
  float fog = smoothstep(12.0, 34.0, length(uCam - vWorld));
  col = mix(col, uBg, fog);
  frag = vec4(col, 1.0);
}`;

function project(m: Float32Array, x: number, y: number, z: number, w: number, h: number) {
  const clipX = m[0] * x + m[4] * y + m[8] * z + m[12];
  const clipY = m[1] * x + m[5] * y + m[9] * z + m[13];
  const clipW = m[3] * x + m[7] * y + m[11] * z + m[15];
  if (clipW <= 0.05) return null;
  return {
    x: (clipX / clipW) * 0.5 + 0.5,
    y: 1 - ((clipY / clipW) * 0.5 + 0.5),
    w,
    h,
  };
}

type TagMap = Record<Exclude<Chip, "all">, HTMLSpanElement | null>;

export function Exhibit() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const tags = useRef<TagMap>({ cpu: null, gpu: null, tpu: null, npu: null });
  const [chip, setChip] = useState<Chip>("all");
  const [work, setWork] = useState<Work>("neural");
  const [step, setStep] = useState(0);
  const [guided, setGuided] = useState(false);
  const [failed, setFailed] = useState(false);
  const [lang, setLang] = useState<Lang>("fr");
  const langReady = useRef(false);
  const live = useRef({ chip: "all" as Chip, work: "neural" as Work, gen: 0 });

  useEffect(() => {
    const saved = localStorage.getItem("quadrant-lang");
    if (saved === "fr" || saved === "en" || saved === "ar") setLang(saved);
    langReady.current = true;
  }, []);

  useEffect(() => {
    const copyTitle = COPY[lang].title;
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === "ar" ? "rtl" : "ltr";
    document.title = copyTitle;
    if (langReady.current) localStorage.setItem("quadrant-lang", lang);
  }, [lang]);

  useEffect(() => {
    live.current.chip = chip;
    live.current.gen += 1;
  }, [chip]);

  useEffect(() => {
    live.current.work = work;
  }, [work]);

  useEffect(() => {
    if (!guided) return;
    const order: Chip[] = ["all", "cpu", "gpu", "tpu", "npu"];
    const id = window.setInterval(() => {
      setChip((current) => order[(order.indexOf(current) + 1) % order.length]);
    }, 9000);
    return () => window.clearInterval(id);
  }, [guided]);

  useEffect(() => {
    const canvas = canvasRef.current;
    const stage = stageRef.current;
    if (!canvas || !stage) return;
    const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
    if (!gl) {
      setFailed(true);
      return;
    }

    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type);
      if (!shader) throw new Error("shader");
      gl.shaderSource(shader, src);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
        throw new Error(gl.getShaderInfoLog(shader) || "compile");
      }
      return shader;
    };

    let program: WebGLProgram;
    try {
      const vs = compile(gl.VERTEX_SHADER, VS);
      const fs = compile(gl.FRAGMENT_SHADER, FS);
      const prog = gl.createProgram();
      if (!prog) throw new Error("program");
      gl.attachShader(prog, vs);
      gl.attachShader(prog, fs);
      gl.bindAttribLocation(prog, 0, "aPos");
      gl.bindAttribLocation(prog, 1, "aNrm");
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
        throw new Error(gl.getProgramInfoLog(prog) || "link");
      }
      program = prog;
    } catch (err) {
      console.error(err);
      setFailed(true);
      return;
    }

    const positions: number[] = [];
    const normals: number[] = [];
    const indices: number[] = [];
    const faceDefs: { n: number[]; v: number[][] }[] = [
      { n: [0, 0, 1], v: [[-0.5, -0.5, 0.5], [0.5, -0.5, 0.5], [0.5, 0.5, 0.5], [-0.5, 0.5, 0.5]] },
      { n: [0, 0, -1], v: [[0.5, -0.5, -0.5], [-0.5, -0.5, -0.5], [-0.5, 0.5, -0.5], [0.5, 0.5, -0.5]] },
      { n: [1, 0, 0], v: [[0.5, -0.5, 0.5], [0.5, -0.5, -0.5], [0.5, 0.5, -0.5], [0.5, 0.5, 0.5]] },
      { n: [-1, 0, 0], v: [[-0.5, -0.5, -0.5], [-0.5, -0.5, 0.5], [-0.5, 0.5, 0.5], [-0.5, 0.5, -0.5]] },
      { n: [0, 1, 0], v: [[-0.5, 0.5, 0.5], [0.5, 0.5, 0.5], [0.5, 0.5, -0.5], [-0.5, 0.5, -0.5]] },
      { n: [0, -1, 0], v: [[-0.5, -0.5, -0.5], [0.5, -0.5, -0.5], [0.5, -0.5, 0.5], [-0.5, -0.5, 0.5]] },
    ];
    for (const face of faceDefs) {
      const base = positions.length / 3;
      for (const v of face.v) {
        positions.push(v[0], v[1], v[2]);
        normals.push(face.n[0], face.n[1], face.n[2]);
      }
      indices.push(base, base + 1, base + 2, base, base + 2, base + 3);
    }

    const vao = gl.createVertexArray();
    gl.bindVertexArray(vao);
    const geo = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, geo);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([...positions, ...normals]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 3, gl.FLOAT, false, 0, 0);
    gl.enableVertexAttribArray(1);
    gl.vertexAttribPointer(1, 3, gl.FLOAT, false, 0, positions.length * 4);

    const ibo = gl.createBuffer();
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, ibo);
    gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(indices), gl.STATIC_DRAW);

    const inst = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, inst);
    gl.bufferData(gl.ARRAY_BUFFER, data.byteLength, gl.DYNAMIC_DRAW);
    const stride = STRIDE * 4;
    for (let loc = 2; loc <= 4; loc++) {
      gl.enableVertexAttribArray(loc);
      gl.vertexAttribPointer(loc, 3, gl.FLOAT, false, stride, (loc - 2) * 12);
      gl.vertexAttribDivisor(loc, 1);
    }
    gl.enableVertexAttribArray(5);
    gl.vertexAttribPointer(5, 1, gl.FLOAT, false, stride, 36);
    gl.vertexAttribDivisor(5, 1);

    gl.enable(gl.DEPTH_TEST);
    gl.useProgram(program);
    const uVP = gl.getUniformLocation(program, "uVP");
    const uCam = gl.getUniformLocation(program, "uCam");
    const uBg = gl.getUniformLocation(program, "uBg");
    const bg: [number, number, number] = [7 / 255, 9 / 255, 13 / 255];

    let userYaw = 0;
    let userPitch = 0;
    let userDist = 0;
    let seenGen = live.current.gen;
    const cam = { yaw: 0.42, pitch: 0.56, dist: 17, tx: 0.25, ty: 0.35, tz: 0 };
    let spin = 0;
    let lastDrag = performance.now();
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let lastStep = 0;
    let frame = 0;
    let stopped = false;

    const resize = () => {
      const rect = stage.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(1, Math.floor(rect.width * dpr));
      const h = Math.max(1, Math.floor(rect.height * dpr));
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
    };
    resize();
    const observer = new ResizeObserver(resize);
    observer.observe(stage);

    let dragging = false;
    let lx = 0;
    let ly = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lx = e.clientX;
      ly = e.clientY;
      lastDrag = performance.now();
      canvas.setPointerCapture(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      userYaw += (e.clientX - lx) * 0.0055;
      userPitch += (e.clientY - ly) * 0.004;
      userPitch = Math.max(-0.35, Math.min(0.55, userPitch));
      lx = e.clientX;
      ly = e.clientY;
      lastDrag = performance.now();
    };
    const onUp = () => {
      dragging = false;
    };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      userDist = Math.max(-6, Math.min(14, userDist + e.deltaY * 0.012));
      lastDrag = performance.now();
    };
    canvas.addEventListener("pointerdown", onDown);
    canvas.addEventListener("pointermove", onMove);
    canvas.addEventListener("pointerup", onUp);
    canvas.addEventListener("pointercancel", onUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    const loop = (now: number) => {
      if (stopped) return;
      frame = requestAnimationFrame(loop);
      const t = (reduced ? now * 0.12 : now) / 1000;
      const { step: s } = phaseOf(t);
      if (s !== lastStep) {
        lastStep = s;
        setStep(s);
      }
      if (live.current.gen !== seenGen) {
        seenGen = live.current.gen;
        userYaw = 0;
        userPitch = 0;
        userDist = 0;
      }
      const aspect = canvas.width / Math.max(1, canvas.height);
      const rig = rigFor(live.current.chip, aspect);
      const idle = !reduced && now - lastDrag > 2800 && live.current.chip === "all" && !dragging;
      if (idle) spin += 0.004;
      const k = 1 - Math.exp(-4.2 * (1 / 60));
      cam.yaw += (rig.yaw + userYaw + spin - cam.yaw) * k;
      cam.pitch += (rig.pitch + userPitch - cam.pitch) * k;
      cam.dist += (rig.dist + userDist - cam.dist) * k;
      cam.tx += (rig.target[0] - cam.tx) * k;
      cam.ty += (rig.target[1] - cam.ty) * k;
      cam.tz += (rig.target[2] - cam.tz) * k;
      cam.pitch = Math.max(0.18, Math.min(1.15, cam.pitch));
      cam.dist = Math.max(4.2, Math.min(28, cam.dist));

      const cp = Math.cos(cam.pitch);
      const eye = [
        cam.tx + cam.dist * cp * Math.sin(cam.yaw),
        cam.ty + cam.dist * Math.sin(cam.pitch),
        cam.tz + cam.dist * cp * Math.cos(cam.yaw),
      ];
      const view = lookAt(eye, [cam.tx, cam.ty, cam.tz], [0, 1, 0]);
      const proj = perspective(0.72, aspect, 0.08, 80);
      const vp = multiply(proj, view);

      const n = buildScene(t, live.current.chip, live.current.work, rig.grid);
      gl.viewport(0, 0, canvas.width, canvas.height);
      gl.clearColor(bg[0], bg[1], bg[2], 1);
      gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
      gl.bindVertexArray(vao);
      gl.bindBuffer(gl.ARRAY_BUFFER, inst);
      gl.bufferSubData(gl.ARRAY_BUFFER, 0, data.subarray(0, n * STRIDE));
      gl.uniformMatrix4fv(uVP, false, vp);
      gl.uniform3f(uCam, eye[0], eye[1], eye[2]);
      gl.uniform3f(uBg, bg[0], bg[1], bg[2]);
      gl.drawElementsInstanced(gl.TRIANGLES, indices.length, gl.UNSIGNED_SHORT, 0, n);

      const rect = stage.getBoundingClientRect();
      (Object.keys(ROW_X) as (keyof typeof ROW_X)[]).forEach((id) => {
        const el = tags.current[id];
        if (!el) return;
        const rowX = ROW_X[id];
        const slot = rig.grid ? GRID_SLOT[id] : { x: rowX, z: 0 };
        const p = project(vp, slot.x, id === "gpu" ? 0.95 : 1.35, slot.z, rect.width, rect.height);
        if (!p || p.x < -0.1 || p.x > 1.1 || p.y < -0.1 || p.y > 1.1) {
          el.style.opacity = "0";
          return;
        }
        el.style.opacity = live.current.chip !== "all" && live.current.chip !== id ? "0.28" : "1";
        el.style.left = `${p.x * 100}%`;
        el.style.top = `${p.y * 100}%`;
      });
    };
    frame = requestAnimationFrame(loop);

    return () => {
      stopped = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      canvas.removeEventListener("pointerdown", onDown);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerup", onUp);
      canvas.removeEventListener("pointercancel", onUp);
      canvas.removeEventListener("wheel", onWheel);
      gl.deleteProgram(program);
      gl.deleteBuffer(geo);
      gl.deleteBuffer(ibo);
      gl.deleteBuffer(inst);
      gl.deleteVertexArray(vao);
    };
  }, []);

  const accent =
    chip === "cpu" ? "var(--color-cpu)" : chip === "gpu" ? "var(--color-gpu)" : chip === "tpu" ? "var(--color-tpu)" : chip === "npu" ? "var(--color-npu)" : "var(--color-fg)";
  const metrics: Metric[] = ["debit", "reponse", "energie", "souplesse"];
  const text = COPY[lang];
  const beat = text.steps[chip][step];
  const works = (["general", "matmul", "neural", "image"] as const).map((id) => ({ id, label: text.works[id] }));
  const chips = (["all", "cpu", "gpu", "tpu", "npu"] as const).map((id) => ({ id, label: text.chips[id] }));

  return (
    <main className="exhibit" dir={lang === "ar" ? "rtl" : "ltr"} lang={lang}>
      <header className="topbar">
        <div className="brand-row">
          <div>
            <p className="brand-kicker">{text.kicker}</p>
            <h1 className="brand-title">{text.title}</h1>
          </div>
          <div className="lang-switch" role="group" aria-label={text.langLabel}>
            {LANGS.map((item) => (
              <button
                key={item.id}
                className="lang"
                data-on={lang === item.id}
                aria-pressed={lang === item.id}
                onClick={() => setLang(item.id)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
        <div className="workloads" role="tablist" aria-label={text.workLabel}>
          {works.map((item) => (
            <button
              key={item.id}
              className="work"
              role="tab"
              aria-selected={work === item.id}
              data-on={work === item.id}
              onClick={() => setWork(item.id)}
            >
              {item.label}
            </button>
          ))}
          <button className="ghost" data-on={guided} aria-pressed={guided} onClick={() => setGuided((v) => !v)}>
            {guided ? text.guidedOn : text.guidedOff}
          </button>
        </div>
      </header>

      <div className="stage" ref={stageRef}>
        <canvas ref={canvasRef} aria-hidden="true" />
        {failed && <p className="fallback">{text.fallback}</p>}
        {(["cpu", "gpu", "tpu", "npu"] as const).map((id) => (
          <span
            key={id}
            className="nametag"
            ref={(node) => {
              tags.current[id] = node;
            }}
            style={{ color: `var(--color-${id})` }}
          >
            {id.toUpperCase()}
          </span>
        ))}
        <p className="beat">
          <strong>
            {step + 1}/4 · {beat.t}.
          </strong>{" "}
          {beat.d}
        </p>
      </div>

      <nav className="dock" aria-label={text.dock}>
        {chips.map((item) => (
          <button
            key={item.id}
            className="chip"
            data-id={item.id}
            data-on={chip === item.id}
            aria-pressed={chip === item.id}
            onClick={() => {
              setGuided(false);
              setChip(item.id);
            }}
          >
            <span className="pip" />
            {item.label}
          </button>
        ))}
      </nav>

      <aside className="panel" style={{ ["--accent" as string]: accent }}>
        <div className="panel-head">
          <h2>{text.heading[chip]}</h2>
          <span className="score-name">{text.full[chip]}</span>
        </div>
        <p className="role">{text.role[chip]}</p>
        <ol className="steps">
          {text.steps[chip].map((item, index) => (
            <li key={item.t} data-on={index === step}>
              <strong>
                {index + 1}. {item.t}
              </strong>
              {item.d}
            </li>
          ))}
        </ol>
        <p className="story">{text.story[work][chip]}</p>
        <div className="scores">
          {metrics.map((metric) => (
            <div className="score-row" key={metric}>
              <span className="score-name">{text.metric[metric]}</span>
              <div className="bars" aria-hidden="true">
                {(["cpu", "gpu", "tpu", "npu"] as const).map((id) => (
                  <div className={`bar ${id}`} key={id}>
                    <span style={{ ["--w" as string]: `${SCORES[work][metric][id]}%` }} />
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        <ul className="ops">
          <li className="cpu">
            CPU <b>{OPS[work].cpu}</b>
          </li>
          <li className="gpu">
            GPU <b>{OPS[work].gpu}</b>
          </li>
          <li className="tpu">
            TPU <b>{OPS[work].tpu}</b>
          </li>
          <li className="npu">
            NPU <b>{OPS[work].npu}</b>
          </li>
        </ul>
        <p className="hint">{text.hint}</p>
      </aside>
    </main>
  );
}
