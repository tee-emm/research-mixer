import type { Ingredient } from "../lib/types";
import { GlassSurface } from "./glass/GlassSurface";
import type React from "react";

interface OptionGroupProps<Id extends string> {
  step: number;
  title: string;
  hint: string;
  options: ReadonlyArray<Ingredient<Id>>;
  value: Id;
  accent?: string;
  onChange: (id: Id) => void;
}

/**
 * Reusable, accessible single-select group rendered as tactile glass chips.
 * Each chip is a <GlassSurface> (decorative glass) wrapping a real
 * <button role="radio"> (semantic / keyboard target).
 */
export function OptionGroup<Id extends string>({
  step,
  title,
  hint,
  options,
  value,
  accent,
  onChange,
}: OptionGroupProps<Id>) {
  const groupId = `group-${title.replace(/\s+/g, "-").toLowerCase()}`;

  return (
    <section className="option-group" aria-labelledby={`${groupId}-label`}>
      <header className="option-group__head">
        <span className="step-pill" aria-hidden="true">
          {step}
        </span>
        <div>
          <h2 id={`${groupId}-label`} className="option-group__title">
            {title}
          </h2>
          <p className="option-group__hint">{hint}</p>
        </div>
      </header>

      <div className="chip-grid" role="radiogroup" aria-labelledby={`${groupId}-label`}>
        {options.map((opt) => {
          const selected = opt.id === value;
          return (
            <GlassSurface
              key={opt.id}
              type="rounded"
              borderRadius={20}
              tintOpacity={selected ? 0.08 : 0.04}
              className={`chip${selected ? " chip--selected" : ""}`}
              webgl={selected}
              style={
                selected && accent
                  ? ({ "--vibe-accent": accent } as React.CSSProperties)
                  : undefined
              }
            >
              {/*
               * The <button> is the real interactive / accessible node.
               * Glass is purely decorative; clicks pass through to this button.
               */}
              <button
                type="button"
                role="radio"
                aria-checked={selected}
                className="chip__btn"
                onClick={() => onChange(opt.id)}
              >
                <span className="chip__emoji" aria-hidden="true">
                  {opt.emoji}
                </span>
                <span className="chip__text">
                  <span className="chip__label">{opt.label}</span>
                  <span className="chip__blurb">{opt.blurb}</span>
                </span>
              </button>
            </GlassSurface>
          );
        })}
      </div>
    </section>
  );
}
