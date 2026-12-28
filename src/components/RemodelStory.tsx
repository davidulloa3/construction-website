"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";

const stages = [
  [
    "frame",
    "Framing",
    "Exposed studs and ceiling joists around the kitchen openings",
  ],
  [
    "drywall",
    "Drywall",
    "Taped drywall and plumbing connections on the back wall",
  ],
  [
    "boxes",
    "Cabinet boxes",
    "Unfinished wood cabinets around the island and perimeter",
  ],
  [
    "finish",
    "Completed kitchen",
    "White island with pendant lighting and dark wood floors",
  ],
];
export default function RemodelStory() {
  const track = useRef<HTMLElement>(null);
  const [active, setActive] = useState(3);
  const [ready, setReady] = useState(false);
  const [failed, setFailed] = useState(false);
  // Next invokes onLoad after decoding. A responsive source change may abort
  // an earlier decode, so wait for successful loads rather than treating an
  // interrupted resize as a permanent failure.
  const loaded = useRef(new Set<string>());
  useEffect(() => {
    const el = track.current;
    if (!el || failed) return;
    if (!ready) return;
    const motion = matchMedia("(prefers-reduced-motion: reduce)");
    const layers = el.querySelectorAll<HTMLImageElement>(".stages img");
    let frame = 0;
    let previous = -1;
    const panel = el.querySelector<HTMLElement>(".panel");
    if (!panel) return;
    function reset() {
      previous = -1;
      for (const layer of layers) layer.style.removeProperty("clip-path");
    }
    function update() {
      frame = 0;
      if (!el || !panel) return;

      if (motion.matches) {
        reset();
        return;
      }
      const { top, height } = el.getBoundingClientRect();

      const start = Number.parseFloat(getComputedStyle(panel).top);
      const progress = Math.min(
        1,
        Math.max(0, (start - top) / Math.max(1, height - panel.offsetHeight)),
      );
      if (progress === previous) return;
      previous = progress;
      // Hold each stage still at its midpoint, scrubbing only the reveal between stages.
      layers.forEach((layer, i) => {
        if (i === 0) return;
        // Smooth the start and end without introducing a time-based lag on reversal.
        const t = Math.min(1, Math.max(0, 0.5 + (i - 4 * progress) * 1.24));
        const hidden = t * t * (3 - 2 * t);
        layer.style.clipPath = "inset(0 " + hidden * 100 + "% 0 0)";
      });
      setActive(Math.max(0, Math.min(3, Math.floor(progress * 4))));
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(update);
    }
    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    motion.addEventListener("change", schedule);
    return () => {
      cancelAnimationFrame(frame);
      reset();
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      motion.removeEventListener("change", schedule);
    };
  }, [ready, failed]);
  function select(index: number) {
    const el = track.current;
    if (!el) return;
    setActive(index);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const panel = el.firstElementChild as HTMLElement;
    const offset = Number.parseFloat(getComputedStyle(panel).top);
    window.scrollTo({
      top:
        scrollY +
        el.getBoundingClientRect().top -
        offset +
        ((index + 0.5) / 4) * (el.offsetHeight - panel.offsetHeight),
      behavior: "instant",
    });
  }
  return (
    <section
      id="transformations"
      aria-label="Kitchen remodel stages"
      className="track"
      ref={track}
      data-live={ready && !failed}
      data-failed={failed}
    >
      <div className="panel">
        <div className="caption">
          <h2>From frame to finish</h2>
          <p>Kitchen concept visualization</p>
        </div>
        <div className="stages">
          {stages.map(([file, , alt], i) => (
            <Image
              key={file}
              fill
              fetchPriority="low"
              sizes="(max-width: 760px) 100vw, 88vw"
              src={"/story/" + file + ".webp"}
              alt={alt}
              aria-hidden={active !== i}
              data-visible={i === active}
              onLoad={() => {
                loaded.current.add(file);
                if (loaded.current.size === stages.length) setReady(true);
              }}
              onError={() => {
                setActive(file === "finish" ? 0 : 3);
                setFailed(true);
              }}
            />
          ))}
        </div>
        {ready && !failed && (
          <div className="steps">
            {stages.map(([file, label], i) => (
              <button
                key={file}
                type="button"
                aria-pressed={active === i}
                onClick={() => select(i)}
              >
                <span>0{i + 1}</span>
                {i < 2 ? label : (
                  <>
                    <span className="wide-label">{label}</span>
                    <span className="short-label">{i === 2 ? "Cabinetry" : "Complete"}</span>
                  </>
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
