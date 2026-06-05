import { useEffect, useRef } from "react";
import { Header } from "./components/Header";
import { MixerControls } from "./components/MixerControls";
import { SignatureMixes } from "./components/SignatureMixes";
import { ShakerPanel } from "./components/ShakerPanel";
import { ResultCard } from "./components/ResultCard";
import { SavedCards } from "./components/SavedCards";
import { BuildNotes } from "./components/BuildNotes";
import { useResearchMixer } from "./hooks/useResearchMixer";
import { useGlassResample } from "./hooks/useGlassResample";
import { applyGlassPresetGlobal } from "./lib/glassPresets";

export default function App() {
  const mixer = useResearchMixer();
  const vibeTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Task 14: apply the per-vibe glass preset globally, debounced 50ms.
  useEffect(() => {
    clearTimeout(vibeTimerRef.current);
    vibeTimerRef.current = setTimeout(
      () => applyGlassPresetGlobal(mixer.vibeId),
      50,
    );
    return () => clearTimeout(vibeTimerRef.current);
  }, [mixer.vibeId]);

  // Task 15: resample all glass surfaces when key state changes.
  const { triggerResample } = useGlassResample([
    mixer.card,
    mixer.vibeId,
    mixer.saved.length,
  ]);

  // Resample after the mix animation completes.
  useEffect(() => {
    if (!mixer.isMixing) {
      const timer = setTimeout(triggerResample, 650); // after deal-in animation
      return () => clearTimeout(timer);
    }
  }, [mixer.isMixing, triggerResample]);

  return (
    <div className="app">
      {/* Skip link for keyboard/AT users */}
      <a className="skip-link" href="#main-mixer">
        Skip to mixer
      </a>

      <div className="app__shell">
        <Header />

        <SignatureMixes current={mixer.selection} onPick={mixer.applyPreset} />

        <main id="main-mixer" className="layout">
          <div className="layout__controls">
            <MixerControls
              moodId={mixer.moodId}
              goalId={mixer.goalId}
              settingId={mixer.settingId}
              vibeId={mixer.vibeId}
              setMoodId={mixer.setMoodId}
              setGoalId={mixer.setGoalId}
              setSettingId={mixer.setSettingId}
              setVibeId={mixer.setVibeId}
            />
          </div>

          <aside className="layout__result">
            <div className="layout__sticky">
              <ShakerPanel
                moodId={mixer.moodId}
                goalId={mixer.goalId}
                settingId={mixer.settingId}
                vibeId={mixer.vibeId}
                isMixing={mixer.isMixing}
                hasCard={!!mixer.card}
                onMix={mixer.mix}
              />
              <ResultCard
                card={mixer.card}
                isMixing={mixer.isMixing}
                isSaved={mixer.isCurrentSaved}
                onSave={mixer.saveCurrent}
                onRemix={mixer.mix}
              />
            </div>
          </aside>
        </main>

        <SavedCards cards={mixer.saved} onRemove={mixer.removeSaved} />
        <BuildNotes />

        <footer className="app__footer">
          <p>
            Made for the UX research community · Template-based + Liquid Glass,
            ready for an AI mixer when you are.
          </p>
        </footer>
      </div>
    </div>
  );
}
