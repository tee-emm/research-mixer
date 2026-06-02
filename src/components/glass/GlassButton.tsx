/**
 * GlassButton — two usage paths:
 *
 * 1. TEXT-ONLY (preferred for simple CTA / action buttons):
 *    Pass `text` — the upstream Button class renders it as a native overlay.
 *    React's `onClick` is wired to the element via native addEventListener.
 *
 * 2. RICH-CONTENT (chips, multi-line labels):
 *    DON'T use GlassButton. Use <GlassSurface> with a real <button> in children.
 *    The radio-group semantics that chips need cannot be delivered by Button.
 */
import React, { forwardRef, useEffect, useImperativeHandle, useRef, useState } from "react";
import type { GlassContainerInstance } from "../../types/liquid-glass";
import { useGlassReady } from "../../hooks/useGlassReady";

const INSTANCE_CAP = 32; // raised: 18 chips + masthead + dial + card + badge + 4 buttons = 26

interface GlassButtonProps {
  type?: "rounded" | "circle" | "pill";
  size?: number;
  tintOpacity?: number;
  warp?: boolean;
  className?: string;
  ariaLabel?: string;
  disabled?: boolean;
  onClick?: () => void;
  /** Text-only path: label rendered by the upstream Button class. */
  text?: string;
  /** Rich-content path: arbitrary React overlaid above the glass. */
  children?: React.ReactNode;
}

export interface GlassButtonHandle {
  instance: GlassContainerInstance | null;
}

const GlassButton = forwardRef<GlassButtonHandle, GlassButtonProps>(
  function GlassButton(
    {
      type = "pill",
      size = 16,
      tintOpacity = 0.25,
      warp = false,
      className = "",
      ariaLabel,
      disabled = false,
      onClick,
      text,
      children,
    },
    ref,
  ) {
    if (text !== undefined && children !== undefined) {
      console.warn(
        "GlassButton: pass either `text` or `children`, not both. `children` ignored.",
      );
    }

    const hostRef = useRef<HTMLDivElement>(null);
    const instanceRef = useRef<GlassContainerInstance | null>(null);
    const onClickRef = useRef(onClick);
    onClickRef.current = onClick;

    const { ready, fallback } = useGlassReady();
    // Track whether we hit the instance cap (needs CSS fallback, not glass).
    const [capped, setCapped] = useState(false);
    // Track whether the glass element was successfully mounted.
    const [glassActive, setGlassActive] = useState(false);

    useEffect(() => {
      if (!ready || fallback || !hostRef.current) return;

      // Instance cap — fall back gracefully.
      if (window.Container.instances.length >= INSTANCE_CAP) {
        setCapped(true);
        return;
      }

      const host = hostRef.current;
      const inst = new window.Button({
        type,
        size,
        tintOpacity,
        warp,
        text: text ?? "",
      });
      instanceRef.current = inst;

      const el = inst.element;

      // Accessibility
      el.setAttribute("role", "button");
      el.setAttribute("tabindex", disabled ? "-1" : "0");
      el.setAttribute("aria-label", ariaLabel ?? text ?? "");
      if (disabled) el.setAttribute("aria-disabled", "true");

      const handleClick = () => {
        if (disabled) return;
        onClickRef.current?.();
      };
      const handleKey = (e: KeyboardEvent) => {
        if (disabled) return;
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onClickRef.current?.();
        }
      };

      el.addEventListener("click", handleClick);
      el.addEventListener("keydown", handleKey);

      if (disabled) el.classList.add("glass-btn--disabled");

      host.appendChild(el);
      setGlassActive(true);

      return () => {
        el.removeEventListener("click", handleClick);
        el.removeEventListener("keydown", handleKey);
        if (el.parentNode) el.parentNode.removeChild(el);
        const idx = window.Container.instances.indexOf(inst);
        if (idx > -1) window.Container.instances.splice(idx, 1);
        instanceRef.current = null;
        setGlassActive(false);
      };
    }, [ready, fallback, type, size, tintOpacity, warp, text, ariaLabel, disabled]);

    // Update tabIndex/aria-disabled reactively when `disabled` flips.
    useEffect(() => {
      const el = instanceRef.current?.element;
      if (!el) return;
      el.setAttribute("tabindex", disabled ? "-1" : "0");
      if (disabled) {
        el.setAttribute("aria-disabled", "true");
        el.classList.add("glass-btn--disabled");
      } else {
        el.removeAttribute("aria-disabled");
        el.classList.remove("glass-btn--disabled");
      }
    }, [disabled]);

    useImperativeHandle(ref, () => ({
      get instance() { return instanceRef.current; },
    }));

    // Pure CSS fallback: reduced-motion, no-WebGL, or library failed.
    if (fallback) {
      return (
        <button
          className={`btn btn--ghost glass-btn-fallback ${disabled ? "is-active" : ""} ${className}`}
          disabled={disabled}
          aria-label={ariaLabel ?? text}
          aria-pressed={disabled ? true : undefined}
          onClick={() => !disabled && onClickRef.current?.()}
        >
          {children ?? text}
        </button>
      );
    }

    // Glass path (or instance-cap fallback rendered as a button inside the host).
    // The host div is ALWAYS rendered so hostRef is available to the useEffect.
    return (
      <div
        ref={hostRef}
        className={`glass-btn-host ${disabled ? "glass-btn-host--disabled" : ""} ${className}`}
        style={{ display: "inline-flex", position: "relative" }}
      >
        {/* Instance-cap or not-yet-ready: render a visible fallback inside the host */}
        {(capped || !glassActive) && (
          <button
            className={`btn btn--ghost glass-btn-fallback ${disabled ? "is-active" : ""}`}
            disabled={disabled}
            aria-label={ariaLabel ?? text}
            aria-pressed={disabled ? true : undefined}
            onClick={() => !disabled && onClickRef.current?.()}
            style={glassActive ? { display: "none" } : undefined}
          >
            {children ?? text}
          </button>
        )}
        {/* children is the rich-content path — rendered above the Button's own text overlay */}
        {children && glassActive && (
          <div className="glass-surface__children" style={{ pointerEvents: "none" }}>
            {children}
          </div>
        )}
      </div>
    );
  },
);

GlassButton.displayName = "GlassButton";
export { GlassButton };
