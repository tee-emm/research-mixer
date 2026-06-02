import { OptionGroup } from "./OptionGroup";
import { VibeDial } from "./VibeDial";
import { GlassButton } from "./glass/GlassButton";
import { MOODS } from "../data/moods";
import { GOALS } from "../data/goals";
import { SETTINGS } from "../data/settings";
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
  isMixing: boolean;
  onMix: () => void;
}

/** The left-hand "bar": the four ingredient selectors plus the glass Mix CTA. */
export function MixerControls({
  moodId,
  goalId,
  settingId,
  vibeId,
  setMoodId,
  setGoalId,
  setSettingId,
  setVibeId,
  isMixing,
  onMix,
}: MixerControlsProps) {
  const mixLabel = isMixing ? "Mixing…" : "🍸  Mix my card";

  return (
    <div className="mixer-controls">
      <OptionGroup
        step={1}
        title="Research Mood"
        hint="Pick the feeling you're bringing to the room."
        options={MOODS}
        value={moodId}
        onChange={setMoodId}
      />
      <OptionGroup
        step={2}
        title="Community Goal"
        hint="What do you actually want out of this?"
        options={GOALS}
        value={goalId}
        onChange={setGoalId}
      />
      <OptionGroup
        step={3}
        title="Conversation Setting"
        hint="Where is this conversation happening?"
        options={SETTINGS}
        value={settingId}
        onChange={setSettingId}
      />
      <VibeDial step={4} value={vibeId} onChange={setVibeId} />

      <div className="mix-action" aria-live="polite">
        <GlassButton
          type="pill"
          size={18}
          tintOpacity={0.5}
          text={mixLabel}
          ariaLabel={isMixing ? "Mixing your card" : "Mix my card"}
          disabled={isMixing}
          onClick={onMix}
          className="mix-glass-host"
        />
        <p className="mix-action__hint">
          Hit it again any time to shake up a fresh variant.
        </p>
      </div>
    </div>
  );
}
