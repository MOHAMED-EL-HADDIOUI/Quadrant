import { useEffect, useState } from "react";

// Boot splash: shown from first paint (it ships in the SSR HTML) and removed
// once webfonts resolve and a minimum beat has elapsed, so the 3D quadrant is
// actually seen instead of flashing past. A hard cap guarantees it never traps
// the visitor if `document.fonts.ready` hangs.
const MIN_MS = 1600;
const MAX_MS = 4000;
const FADE_MS = 600;

const CHIPS = ["cpu", "gpu", "tpu", "npu"] as const;
const FACES = ["front", "back", "right", "left", "top", "bottom"] as const;

export function BootLoader() {
  const [hiding, setHiding] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const minMs = reduced ? 500 : MIN_MS;
    const fadeMs = reduced ? 180 : FADE_MS;
    const start = performance.now();
    let finished = false;

    const dismiss = () => {
      if (finished) return;
      finished = true;
      setHiding(true);
      window.setTimeout(() => setGone(true), fadeMs);
    };

    const fontsReady: Promise<unknown> =
      typeof document !== "undefined" && document.fonts ? document.fonts.ready : Promise.resolve();

    const waitMin = fontsReady.then(() => {
      const elapsed = performance.now() - start;
      return new Promise((resolve) => window.setTimeout(resolve, Math.max(0, minMs - elapsed)));
    });

    const hardCap = new Promise((resolve) => window.setTimeout(resolve, MAX_MS));
    void Promise.race([waitMin, hardCap]).then(dismiss);

    return () => {
      finished = true;
    };
  }, []);

  if (gone) return null;

  return (
    <div className="loader" data-hiding={hiding} role="status" aria-label="Quadrant — chargement">
      <div className="loader-scene" aria-hidden="true">
        <div className="loader-rig">
          <div className="loader-core" />
          {CHIPS.map((id) => (
            <div key={id} className={`q-cube q-${id}`}>
              {FACES.map((face) => (
                <div key={face} className={`q-face q-face-${face}`} />
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="loader-word">
        <span className="loader-name">Quadrant</span>
        <span className="loader-sub">CPU · GPU · TPU · NPU</span>
        <span className="loader-bar">
          <span />
        </span>
      </div>
    </div>
  );
}