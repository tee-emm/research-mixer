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
}

/**
 * The "bar back" — the four ingredient selectors. The generate CTA now lives
 * in the ShakerPanel ("Your Mix"), so this column is purely about choosing
 * what goes into the shaker.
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
}: MixerControlsProps) {
  const vibeAccent = VIBE_BY_ID[vibeId].accent;

  return (
    <div className="mixer-controls">
      <OptionGroup
        step={1}
        title="Research Mood"
        hint="Pick the feeling you're bringing to the room."
        options={MOODS}
        value={moodId}
        accent={vibeAccent}
        onChange={setMoodId}
      />
      <OptionGroup
        step={2}
        title="Community Goal"
        hint="What do you actually want out of this?"
        options={GOALS}
        value={goalId}
        accent={vibeAccent}
        onChange={setGoalId}
      />
      <OptionGroup
        step={3}
        title="Conversation Setting"
        hint="Where is this conversation happening?"
        options={SETTINGS}
        value={settingId}
        accent={vibeAccent}
        onChange={setSettingId}
      />
      <VibeDial step={4} value={vibeId} onChange={setVibeId} />
    </div>
  );
}
