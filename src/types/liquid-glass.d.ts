/// <reference lib="dom" />

/**
 * Ambient TypeScript declarations for the vendored Liquid Glass JS library.
 * Verified against dashersw/liquid-glass-js@78cb6cc (container.js / button.js).
 */

export type GlassShape = "rounded" | "circle" | "pill";

export interface GlassContainerOptions {
  borderRadius?: number;
  type?: GlassShape;
  tintOpacity?: number;
}

export interface GlassButtonOptions extends GlassContainerOptions {
  text?: string;
  /** Font size in px. */
  size?: number;
  onClick?: (text: string) => void;
  warp?: boolean;
}

/** WebGL reference bag populated after shader setup. */
export interface GlassGlRefs {
  gl: WebGLRenderingContext | WebGL2RenderingContext;
  texture: WebGLTexture;
  textureSizeLoc: WebGLUniformLocation;
  scrollYLoc: WebGLUniformLocation;
  positionLoc: number;
  texcoordLoc: number;
  resolutionLoc: WebGLUniformLocation;
  pageHeightLoc: WebGLUniformLocation;
  viewportHeightLoc: WebGLUniformLocation;
  blurRadiusLoc: WebGLUniformLocation;
  borderRadiusLoc: WebGLUniformLocation;
  containerPositionLoc: WebGLUniformLocation;
  warpLoc: WebGLUniformLocation;
  edgeIntensityLoc: WebGLUniformLocation;
  rimIntensityLoc: WebGLUniformLocation;
  baseIntensityLoc: WebGLUniformLocation;
  edgeDistanceLoc: WebGLUniformLocation;
  rimDistanceLoc: WebGLUniformLocation;
  baseDistanceLoc: WebGLUniformLocation;
  cornerBoostLoc: WebGLUniformLocation;
  rippleEffectLoc: WebGLUniformLocation;
  tintOpacityLoc: WebGLUniformLocation;
  imageLoc: WebGLUniformLocation;
  positionBuffer: WebGLBuffer;
  texcoordBuffer: WebGLBuffer;
}

export interface GlassContainerInstance {
  /** The library-managed wrapper div (.glass-container). */
  readonly element: HTMLElement;
  /** The WebGL canvas inside element. */
  readonly canvas: HTMLCanvasElement;
  /** Populated after WebGL initialisation; may be empty object initially. */
  gl_refs: Partial<GlassGlRefs>;
  tintOpacity: number;
  width: number;
  height: number;
  webglInitialized: boolean;
  children: GlassContainerInstance[];

  addChild(child: GlassContainerInstance): GlassContainerInstance;
  removeChild(child: GlassContainerInstance): void;
  /** Re-reads getBoundingClientRect inside a rAF; call after DOM resize. */
  updateSizeFromDOM(): void;
  /** Assigned asynchronously inside startRenderLoop. May be undefined early. */
  render?: () => void;
}

export interface GlassContainerCtor {
  new (opts?: GlassContainerOptions): GlassContainerInstance;
  instances: GlassContainerInstance[];
  pageSnapshot: HTMLCanvasElement | null;
  isCapturing: boolean;
  waitingForSnapshot: GlassContainerInstance[];
}

export interface GlassButtonCtor {
  new (opts?: GlassButtonOptions): GlassContainerInstance;
}

/** Values set before any Container is constructed so setupShader picks them up. */
export interface GlassControls {
  /** Baked at shader setup — set BEFORE first instance, cannot change live. */
  blurRadius?: number;
  edgeIntensity?: number;
  rimIntensity?: number;
  baseIntensity?: number;
  edgeDistance?: number;
  rimDistance?: number;
  baseDistance?: number;
  cornerBoost?: number;
  rippleEffect?: number;
}

declare global {
  interface Window {
    Container: GlassContainerCtor;
    Button: GlassButtonCtor;
    html2canvas: (
      el: HTMLElement,
      opts?: Record<string, unknown>,
    ) => Promise<HTMLCanvasElement>;
    __liquidGlassReady?: boolean;
    glassControls?: GlassControls;
  }
}

export {};
