import { useCallback, useMemo, useState } from "react";
import type {
  ConversationCard,
  GoalId,
  MixSelection,
  MoodId,
  SettingId,
  VibeId,
} from "../lib/types";
import { cardGenerator } from "../lib/generator";
import { localCardStore } from "../lib/storage";

/** Sensible defaults so the first render already shows a complete mix. */
const DEFAULTS = {
  moodId: "stakeholder-chaos" as MoodId,
  goalId: "advice" as GoalId,
  settingId: "event-breakout" as SettingId,
  vibeId: "warm" as VibeId,
};

/**
 * Central state for the mixer. Owns the current selection, the generated card,
 * the "mixing" animation flag, and the saved-cards collection. Components stay
 * presentational and read everything from here.
 */
export function useResearchMixer() {
  const [moodId, setMoodId] = useState<MoodId>(DEFAULTS.moodId);
  const [goalId, setGoalId] = useState<GoalId>(DEFAULTS.goalId);
  const [settingId, setSettingId] = useState<SettingId>(DEFAULTS.settingId);
  const [vibeId, setVibeId] = useState<VibeId>(DEFAULTS.vibeId);

  const [card, setCard] = useState<ConversationCard | null>(null);
  const [isMixing, setIsMixing] = useState(false);
  const [seed, setSeed] = useState(0);
  const [saved, setSaved] = useState<ConversationCard[]>(() =>
    localCardStore.list(),
  );

  const selection = useMemo(
    () => ({ moodId, goalId, settingId, vibeId }),
    [moodId, goalId, settingId, vibeId],
  );

  /** Generate (or re-mix) a card, with a short shuffle animation window. */
  const mix = useCallback(() => {
    setIsMixing(true);
    const nextSeed = seed + 1;
    setSeed(nextSeed);
    // Let the shuffle animation play before swapping in the result.
    window.setTimeout(() => {
      const generated = cardGenerator.generate(selection, nextSeed);
      // Generator is sync today but typed to allow a Promise later.
      Promise.resolve(generated).then((c) => {
        setCard(c);
        setIsMixing(false);
      });
    }, 620);
  }, [selection, seed]);

  /** Apply a full selection at once (used by House Specials presets). */
  const applyPreset = useCallback((sel: MixSelection) => {
    setMoodId(sel.moodId);
    setGoalId(sel.goalId);
    setSettingId(sel.settingId);
    setVibeId(sel.vibeId);
  }, []);

  const saveCurrent = useCallback(() => {
    if (!card) return;
    setSaved(localCardStore.save(card));
  }, [card]);

  const removeSaved = useCallback((id: string) => {
    setSaved(localCardStore.remove(id));
  }, []);

  const isCurrentSaved = useMemo(
    () => !!card && saved.some((c) => c.id === card.id),
    [card, saved],
  );

  return {
    // selection
    moodId,
    goalId,
    settingId,
    vibeId,
    setMoodId,
    setGoalId,
    setSettingId,
    setVibeId,
    selection,
    applyPreset,
    // result
    card,
    isMixing,
    mix,
    // saving
    saved,
    saveCurrent,
    removeSaved,
    isCurrentSaved,
  };
}
