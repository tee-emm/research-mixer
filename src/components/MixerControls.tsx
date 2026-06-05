import { useEffect, useRef } from "react";
import { OptionGroup } from "./OptionGroup";
import { VibeDial } from "./VibeDial";
import { MOODS } from "../data/moods";
import { GOALS } from "../data/goals";
import { SETTINGS } from "../data/settings";
import { VIBE_BY_ID } from "../data/vibes";
import type { GoalId, MoodId, SettingId, VibeId } from "../lib/types";

interface MixerControlsProps {
  moodId: MoodId;
  goalId: GoalId;
  settingId: SettingId;
  vibeId: VibeId;
  setMoodId: (id: MoodId) => void;
  setGoalId: (id: GoalId) => void;
  setSettingId: (id: SettingId) => void;
  setVibeId: (id: VibeId) => void;
  /** Which step is visible (0..3). */
  step: number;
  setStep: (n: number) => void;
}

const STEP_LABELS = ["Mood", "Goal", "Setting", "Vibe"];
const LAST = STEP_LABELS.length - 1;

/**
 * The "bar back" — now a progressive stepper. One selector is shown at a time
 * (Mood → Goal → Setting → Vibe) with a clickable progress row and Back/Next
 * nav. Picking an option auto-advances; the "Your Mix" panel stays visible so
 * the drink builds up as you go.
 */
export function MixerControls({
  moodId,
  goalId,
  settingId,
  vibeId,
  setMoodId,
  setGoalId,
  setSettingId,
  setVibeId,
  step,
  setStep,
}: MixerControlsProps) {
  const vibeAccent = VIBE_BY_ID[vibeId].accent;
  const advanceTimer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  useEffect(() => () => clearTimeout(advanceTimer.current), []);

  /** Set a value, then gently advance to the next step (for steps 0–2). */
  function pick<Id>(setter: (id: Id) => void, id: Id) {
    setter(id);
    if (step < LAST) {
      clearTimeout(advanceTimer.current);
      advanceTimer.current = setTimeout(() => setStep(step + 1), 380);
    }
  }

  const scrollToMix = () =>
    document.querySelector(".shaker")?.scrollIntoView({ behavior: "smooth", block: "start" });

  return (
    <div className="mixer-controls">
      {/* Progress — clickable, jump to any step */}
      <ol className="stepper__progress" aria-label="Build your mix">
        {STEP_LABELS.map((label, i) => (
          <li key={label} className="stepper__step">
            <button
              type="button"
              className={`stepper__dot${i === step ? " is-current" : ""}${i < step ? " is-done" : ""}`}
              aria-current={i === step ? "step" : undefined}
              onClick={() => setStep(i)}
            >
              <span className="stepper__dot-num">{i < step ? "✓" : i + 1}</span>
              <span className="stepper__dot-label">{label}</span>
            </button>
          </li>
        ))}
      </ol>

      {/* Active selector (re-keyed so it animates in on change) */}
      <div className="stepper__body" key={step}>
        {step === 0 && (
          <OptionGroup
            step={1}
            title="Research Mood"
            hint="Pick the feeling you're bringing to the room."
            options={MOODS}
            value={moodId}
            accent={vibeAccent}
            onChange={(id) => pick(setMoodId, id)}
          />
        )}
        {step === 1 && (
          <OptionGroup
            step={2}
            title="Community Goal"
            hint="What do you actually want out of this?"
            options={GOALS}
            value={goalId}
            accent={vibeAccent}
            onChange={(id) => pick(setGoalId, id)}
          />
        )}
        {step === 2 && (
          <OptionGroup
            step={3}
            title="Conversation Setting"
            hint="Where is this conversation happening?"
            options={SETTINGS}
            value={settingId}
            accent={vibeAccent}
            onChange={(id) => pick(setSettingId, id)}
          />
        )}
        {step === 3 && <VibeDial step={4} value={vibeId} onChange={setVibeId} />}
      </div>

      {/* Nav */}
      <div className="stepper__nav">
        <button
          type="button"
          className="btn btn--ghost stepper__btn"
          onClick={() => setStep(Math.max(step - 1, 0))}
          disabled={step === 0}
        >
          ← Back
        </button>
        <span className="stepper__count">
          Step {step + 1} of {STEP_LABELS.length}
        </span>
        {step < LAST ? (
          <button
            type="button"
            className="btn btn--primary stepper__btn"
            onClick={() => setStep(step + 1)}
          >
            Next →
          </button>
        ) : (
          <button
            type="button"
            className="btn btn--primary stepper__btn"
            onClick={scrollToMix}
          >
            See your mix ↓
          </button>
        )}
      </div>
    </div>
  );
}
