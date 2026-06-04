import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import type { GlassContainerInstance, GlassGlRefs } from "../../types/liquid-glass";
import { useGlassReady } from "../../hooks/useGlassReady";

/** Maximum number of live WebGL instances before we fall back to CSS. */
const INSTANCE_CAP = 16;

interface GlassSurfaceProps {
  type?: "rounded" | "circle" | "pill";
  borderRadius?: number;
  tintOpacity?: number;
  className?: string;
  style?: React.CSSProperties;
  children?: React.ReactNode;
  /** Set false for low-priority surfaces that should use the CSS glass fallback. */
  webgl?: boolean;
  onReady?: (instance: GlassContainerInstance) => void;
}

export interface GlassSurfaceHandle {
  instance: GlassContainerInstance | null;
  rerender(): void;
}

function pushTintOpacity(
  instance: GlassContainerInstance | null,
  tintOpacity: number,
): void {
  if (!instance) return;
  instance.tintOpacity = tintOpacity;

  const refs = instance.gl_refs as Partial<GlassGlRefs>;
  if (!refs?.gl || !refs.tintOpacityLoc) return;

  refs.gl.uniform1f(refs.tintOpacityLoc, tintOpacity);
  instance.render?.();
}

/**
 * A React wrapper around the Liquid Glass `Container` class.
 *
 * Architecture:
 *  - Host `<div>` is React-managed (sizing, class, children).
 *  - `inst.element` (.glass-container) is appended as absolute-filled
 *    underlay inside the host; its canvas sits at z-index -1.
 *  - React children render in a sibling `<div>` at z-index 1 — above glass.
 *
 * Falls back to a CSS frosted surface when:
 *  - prefers-reduced-motion is set
 *  - WebGL unavailable
 *  - Library scripts failed to load
 *  - More than INSTANCE_CAP instances already exist
 *  - The element has not entered the viewport yet (lazy init via
 *    IntersectionObserver)
 */
const GlassSurface = forwardRef<GlassSurfaceHandle, GlassSurfaceProps>(
  function GlassSurface(
    {
      type = "rounded",
      borderRadius = 24,
      tintOpacity = 0.2,
      className = "",
      style,
      children,
      webgl = true,
      onReady,
    },
    ref,
  ) {
    const hostRef = useRef<HTMLDivElement>(null);
    const instanceRef = useRef<GlassContainerInstance | null>(null);
    const rafRef = useRef<number | undefined>(undefined);
    const onReadyRef = useRef(onReady);
    const optionsRef = useRef({ type, borderRadius, tintOpacity });
    const [inView, setInView] = useState(false);
    const [useFallback, setUseFallback] = useState(false);
    const [glassActive, setGlassActive] = useState(false);
    const { ready, fallback } = useGlassReady();

    onReadyRef.current = onReady;
    optionsRef.current = { type, borderRadius, tintOpacity };

    // Lazy init: wait until the host is near the viewport.
    useEffect(() => {
      if (!hostRef.current) return;
      if (!("IntersectionObserver" in window)) {
        setInView(true);
        return;
      }

      const el = hostRef.current;
      const io = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setInView(true);
            io.disconnect();
          }
        },
        { rootMargin: "200px" },
      );
      io.observe(el);
      return () => io.disconnect();
    }, []);

    useEffect(() => {
      if (fallback) setUseFallback(true);
    }, [fallback]);

    // Construct the Container once ready + in-view.
    useEffect(() => {
      if (!ready || !inView || !hostRef.current) return;
      if (!webgl || fallback || useFallback || instanceRef.current) return;

      // Instance cap — fall back gracefully rather than hammering WebGL.
      if (window.Container.instances.length >= INSTANCE_CAP) {
        setUseFallback(true);
        return;
      }

      const host = hostRef.current;
      const opts = optionsRef.current;
      const inst = new window.Container(opts);
      instanceRef.current = inst;

      // Make inst.element fill the host absolutely.
      const el = inst.element;
      el.style.position = "absolute";
      el.style.top = "0";
      el.style.left = "0";
      el.style.width = "100%";
      el.style.height = "100%";
      el.style.pointerEvents = "none"; // clicks pass through to React children
      host.insertBefore(el, host.firstChild);

      inst.updateSizeFromDOM();
      onReadyRef.current?.(inst);

      // ResizeObserver: coalesce into one rAF per frame.
      const ro = new ResizeObserver(() => {
        cancelAnimationFrame(rafRef.current!);
        rafRef.current = requestAnimationFrame(() => inst.updateSizeFromDOM());
      });
      ro.observe(host);

      let activeRaf = 0;
      let cancelled = false;
      const markActiveWhenRenderable = () => {
        if (cancelled) return;
        if (inst.webglInitialized || inst.render) {
          setGlassActive(true);
          return;
        }
        activeRaf = requestAnimationFrame(markActiveWhenRenderable);
      };
      activeRaf = requestAnimationFrame(markActiveWhenRenderable);

      return () => {
        cancelled = true;
        cancelAnimationFrame(activeRaf);
        ro.disconnect();
        cancelAnimationFrame(rafRef.current!);
        // Detach from DOM.
        if (el.parentNode) el.parentNode.removeChild(el);
        // Remove from static instances array to prevent leaks + cap bypass.
        const idx = window.Container.instances.indexOf(inst);
        if (idx > -1) window.Container.instances.splice(idx, 1);
        instanceRef.current = null;
        setGlassActive(false);
      };
    }, [ready, fallback, inView, useFallback, webgl]);

    useEffect(() => {
      pushTintOpacity(instanceRef.current, tintOpacity);
    }, [tintOpacity]);

    useImperativeHandle(ref, () => ({
      get instance() { return instanceRef.current; },
      rerender() {
        instanceRef.current?.render?.();
      },
    }));

    const cssFallback = !webgl || fallback || useFallback || !ready || !inView || !glassActive;
    const hostClass = [
      "glass-surface",
      cssFallback ? "glass-surface--fallback" : "",
      className,
    ]
      .filter(Boolean)
      .join(" ");

    return (
      <div ref={hostRef} className={hostClass} style={style}>
        {/* Children render above the glass canvas via position:relative z-index:1 */}
        <div className="glass-surface__children">{children}</div>
      </div>
    );
  },
);

GlassSurface.displayName = "GlassSurface";
export { GlassSurface };
