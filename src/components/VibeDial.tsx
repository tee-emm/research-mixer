import { useEffect, useRef } from "react";
import { VIBES } from "../data/vibes";
import type { VibeId } from "../lib/types";
import { GlassSurface, type GlassSurfaceHandle } from "./glass/GlassSurface";
import { applyGlass } from "../lib/glassPresets";

interface VibeDialProps {
  step: number;
  value: VibeId;
  onChange: (id: VibeId) => void;
}

/**
 * The Vibe Dial — a 1-D slider Warm → Spicy.
 * The outer container is a glass surface whose tint updates live as the vibe
 * changes by pushing the tintOpacityLoc uniform directly (not via glassControls
 * which only applies at construction time).
 */
export function VibeDial({ step, value, onChange }: VibeDialProps) {
  const index = VIBES.findIndex((v) => v.id === value);
  const active = VIBES[index];
  const pct = VIBES.length > 1 ? (index / (VIBES.length - 1)) * 100 : 0;
  const dialRef = useRef<GlassSurfaceHandle>(null);

  // Push updated tint opacity live when vibe changes.
  useEffect(() => {
    const inst = dialRef.current?.instance;
    if (!inst) return;
    // Tint scale: strategic=0.14 … spicy=0.32
    const tintMap: Record<VibeId, number> = {
      warm: 0.22, direct: 0.16, playful: 0.26, strategic: 0.14, spicy: 0.32,
    };
    applyGlass(inst, { tintOpacity: tintMap[value] });
  }, [value]);

  return (
    <section
      className="vibe-dial"
      aria-labelledby="vibe-label"
      style={{ ["--vibe-accent" as string]: active.accent }}
    >
      <GlassSurface
        ref={dialRef}
        type="rounded"
        borderRadius={22}
        tintOpacity={0.06}
        webgl={false}
        style={{ borderRadius: 22 }}
      >
        <header className="option-group__head">
          <span className="step-pill" aria-hidden="true">
            {step}
          </span>
          <div>
            <h2 id="vibe-label" className="option-group__title">
              Vibe Dial
            </h2>
            <p className="option-group__hint">
              Set the tone — it flavours every line on the card.
            </p>
          </div>
        </header>

        <div className="vibe-dial__readout">
          <span className="vibe-dial__emoji" aria-hidden="true">
            {active.emoji}
          </span>
          <span className="vibe-dial__name">{active.label}</span>
          <span className="vibe-dial__blurb">{active.blurb}</span>
        </div>

        <div className="vibe-dial__track-wrap">
          <input
            className="vibe-dial__range"
            type="range"
            min={0}
            max={VIBES.length - 1}
            step={1}
            value={index}
            aria-label="Vibe dial"
            aria-valuetext={active.label}
            onChange={(e) => onChange(VIBES[Number(e.target.value)].id)}
            style={{ ["--fill" as string]: `${pct}%` }}
          />
        </div>

        <div className="vibe-dial__ticks">
          {VIBES.map((v) => (
            <button
              key={v.id}
              type="button"
              className={`vibe-dial__tick${v.id === value ? " is-active" : ""}`}
              aria-pressed={v.id === value}
              onClick={() => onChange(v.id)}
              style={{ ["--tick-accent" as string]: v.accent }}
            >
              {v.label}
            </button>
          ))}
        </div>
      </GlassSurface>
    </section>
  );
}
