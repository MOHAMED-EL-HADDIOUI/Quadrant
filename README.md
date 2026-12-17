<div align="center">

<img src="public/x-banner.jpg" alt="Quadrant — one task, four machines" width="100%" />

# Quadrant

### One task. Four machines. Watch them compete.

An interactive 3D exhibit that follows a single computation as it is executed —
side by side, in real time — by a **CPU**, a **GPU**, a **TPU** and an **NPU**.

[![React 19](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)](https://react.dev)
[![TypeScript strict](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![WebGL2 · raw instanced](https://img.shields.io/badge/WebGL2-raw%20instanced%20renderer-0f1115)](#stack)
[![FR · EN · AR](https://img.shields.io/badge/UI-FR%20%C2%B7%20EN%20%C2%B7%20AR-e6a04a)](#trilingual--rtl)
[![No 3D library](https://img.shields.io/badge/3D%20libs-none-5ddea0)](#stack)

</div>

---

## The idea

Give the same job — writing code, multiplying matrices, running a neural
network, processing an image — to four very different silicon designs, and let
them **race on the same clock**. Every cycle walks through four beats:

> **1. The task arrives** → **2. It is sliced** (queue, tile, pixel or layer —
> depending on the machine) → **3. Execution** (each one advances its own way,
> on the same time) → **4. The result** (out fast, or the queue grows).

The light cube travelling between the chips is the work in progress. Where it
stalls, that machine is the bottleneck.

<img src="docs/preview.png" alt="Quadrant — the four processors executing a neural workload in sync" width="100%" />

## What it does

- **Four workloads** — Code, Matrices, Neurons, Image. Switch and watch every
  machine change behaviour: the GPU's wavefront, the TPU's systolic diagonal,
  the NPU's layer flow, the CPU's lone hero core.
- **Live comparison** — throughput, latency, energy and flexibility bars, plus
  useful operations per cycle, update with the selected workload.
- **Focus mode** — pick a chip in the dock and the camera flies to it; the
  guided tour cycles through all four every nine seconds.
- **Trilingual & RTL** — French, English and Arabic, including full right-to-left
  layout and Arabic typography.
- **A 3D boot loader** — the app opens with a CSS-3D quadrant of chip-cubes
  orbiting a glowing core, then dissolves into the scene.

<img src="docs/boot.png" alt="Quadrant boot loader — four chip-cubes orbiting a glowing core" width="70%" />

## The four machines

| Chip | Personality | Colour |
| --- | --- | --- |
| **CPU** | A few complex cores. Each one carries a task to the finish. | 🟠 `#e6a04a` |
| **GPU** | A crowd of small cores. One instruction, hundreds of data. | 🩵 `#3ec6d6` |
| **TPU** | A systolic grid, born for matrix products. | 🟢 `#5ddea0` |
| **NPU** | On-device inference in short integers, at very low energy. | 🔴 `#ff6a4a` |

## Run it

```bash
npm install
npm run dev            # → http://localhost:8080
```

| Command | What it does |
| --- | --- |
| `npm run dev` | Dev server on `0.0.0.0:8080` (through the env wrapper) |
| `npm run build` | Production build + migrations |
| `npm run preview:restart` | Serve the built output on `127.0.0.1:8081` |
| `npm run typecheck` · `lint` · `test` · `format` | The gates |
| `npm run check:auth` | Dev-vs-build auth-flag parity check |

## Controls

**Drag** to orbit · **wheel** to zoom · **dock buttons** to focus a chip ·
**Parcours guidé** for the automatic tour · **FR / EN / ع** to switch language.

## Stack

React 19 · TanStack Start & Router · Tailwind CSS v4 · Vite 8 · TypeScript
(strict) — and a **hand-written WebGL2 instanced renderer**: one shader pair,
one draw call for up to 2 400 glowing primitives, no three.js, no Babylon.

```text
src/
  components/   exhibit.tsx (the WebGL scene) · boot-loader.tsx
  lib/          copy.ts (FR/EN/AR) · auth scaffolding · og metadata
  routes/       app shell + home
scripts/        dev/build/preview/smoke gates
public/         brand assets & PWA chrome
docs/           screenshots used here
```

## An honest note

The scores are an **illustrative model** of how these architectures trade
throughput against latency and energy — not a benchmark. The numbers live in
one table in `src/components/exhibit.tsx`; change them and the whole exhibit
follows.

---

<div align="center">

*Une tâche, quatre machines — one task, four machines — مهمة واحدة، أربع آلات*

</div>