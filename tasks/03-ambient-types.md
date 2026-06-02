# 03 · Add ambient TypeScript declarations for the global library

**Phase:** Vendor · **Depends on:** 01 · **Blocks:** 04, 05

## Goal

Make `window.Container`, `window.Button`, and `window.html2canvas` type-safe
so the wrapper components don't need `// @ts-ignore` or `any`.

## Steps

1. Create `src/types/liquid-glass.d.ts` with ambient declarations matching
   the upstream API documented in the README:

   ```ts
   /// <reference lib="dom" />

   export type GlassShape = "rounded" | "circle" | "pill";

   export interface GlassContainerOptions {
     borderRadius?: number;
     type?: GlassShape;
     tintOpacity?: number;
   }

   export interface GlassButtonOptions extends GlassContainerOptions {
     text?: string;
     size?: number;
     onClick?: (text: string) => void;
     warp?: boolean;
   }

   export interface GlassContainerInstance {
     readonly element: HTMLElement;
     addChild(child: HTMLElement | GlassContainerInstance): void;
     removeChild(child: HTMLElement | GlassContainerInstance): void;
     updateSizeFromDOM(): void;
     render?(): void;
     gl_refs?: {
       gl: WebGLRenderingContext | WebGL2RenderingContext;
       [key: string]: unknown;
     };
   }

   export interface GlassContainerCtor {
     new (opts?: GlassContainerOptions): GlassContainerInstance;
     instances: GlassContainerInstance[];
   }

   export interface GlassButtonCtor {
     new (opts?: GlassButtonOptions): GlassContainerInstance;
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
       glassControls?: {
         edgeIntensity?: number;
         rimIntensity?: number;
         baseIntensity?: number;
         edgeDistance?: number;
         rimDistance?: number;
         baseDistance?: number;
         cornerBoost?: number;
         rippleEffect?: number;
         blurRadius?: number;
         tintOpacity?: number;
       };
     }
   }

   export {};
   ```

2. Verify the declaration is picked up by TypeScript. `tsconfig.json` already
   has `"include": ["src"]`, so no config change is needed.

## Acceptance checks

- `npx tsc -b` succeeds.
- In any `src/**/*.tsx` file, typing `window.Container` autocompletes to the
  constructor shape and `new window.Container({ type: "pill" })` type-checks
  cleanly (no `any`).

## Do NOT

- Do not add `@types/*` packages. These are bespoke ambient types.
- Do not export anything from `.tsx` files for this — the declaration is
  global side-effect via `declare global`.
