import type { VibeId } from "./types";
import type { GlassContainerInstance, GlassGlRefs } from "../types/liquid-glass";

interface GlassPreset {
  edgeIntensity: number;
  rimIntensity: number;
  baseIntensity: number;
  tintOpacity: number;
  // blurRadius intentionally omitted — baked at shader setup, not live-updatable.
}

/** Per-vibe glass presets. Tuned to match each vibe's character. */
export const GLASS_PRESETS: Record<VibeId, GlassPreset> = {
  warm:      { edgeIntensity: 0.010, rimIntensity: 0.036, baseIntensity: 0.008, tintOpacity: 0.08 },
  direct:    { edgeIntensity: 0.008, rimIntensity: 0.028, baseIntensity: 0.006, tintOpacity: 0.06 },
  playful:   { edgeIntensity: 0.013, rimIntensity: 0.044, baseIntensity: 0.010, tintOpacity: 0.09 },
  strategic: { edgeIntensity: 0.007, rimIntensity: 0.024, baseIntensity: 0.005, tintOpacity: 0.05 },
  spicy:     { edgeIntensity: 0.016, rimIntensity: 0.052, baseIntensity: 0.012, tintOpacity: 0.10 },
};

/**
 * Push a preset's uniforms to a single Container instance and trigger a redraw.
 * Guards for uninitialised gl_refs (fallback mode or early call).
 *
 * tintOpacity is per-instance (not a glassControls key), so it is pushed
 * directly via tintOpacityLoc — see tasks/00-library-facts.md.
 */
export function applyGlass(
  instance: GlassContainerInstance,
  preset: Partial<GlassPreset>,
): void {
  const r = instance.gl_refs as Partial<GlassGlRefs>;
  if (!r || !r.gl) return;
  const gl = r.gl;

  if (preset.edgeIntensity != null && r.edgeIntensityLoc)
    gl.uniform1f(r.edgeIntensityLoc, preset.edgeIntensity);
  if (preset.rimIntensity != null && r.rimIntensityLoc)
    gl.uniform1f(r.rimIntensityLoc, preset.rimIntensity);
  if (preset.baseIntensity != null && r.baseIntensityLoc)
    gl.uniform1f(r.baseIntensityLoc, preset.baseIntensity);
  if (preset.tintOpacity != null && r.tintOpacityLoc)
    gl.uniform1f(r.tintOpacityLoc, preset.tintOpacity);

  instance.render?.();
}

/** Apply a preset to ALL live Container instances. Debounce in the caller. */
export function applyGlassPresetGlobal(vibeId: VibeId): void {
  const preset = GLASS_PRESETS[vibeId];
  // Update glassControls so future instances also pick up edgeIntensity etc.
  if (window.glassControls) {
    window.glassControls.edgeIntensity = preset.edgeIntensity;
    window.glassControls.rimIntensity = preset.rimIntensity;
    window.glassControls.baseIntensity = preset.baseIntensity;
    // blurRadius intentionally left unchanged.
  }
  const { tintOpacity: _tintOpacity, ...livePreset } = preset;
  window.Container?.instances.forEach((inst) => applyGlass(inst, livePreset));
}
