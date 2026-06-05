import { useEffect, useRef, useState } from "react";
import { Header } from "./components/Header";
import { JobAppBanner } from "./components/JobAppBanner";
import { HireMe } from "./components/HireMe";
import { MixerControls } from "./components/MixerControls";
import { SignatureMixes } from "./components/SignatureMixes";
import { ShakerPanel } from "./components/ShakerPanel";
import { ResultCard } from "./components/ResultCard";
import { SavedCards } from "./components/SavedCards";
import { BuildNotes } from "./components/BuildNotes";
import { useResearchMixer } from "./hooks/useResearchMixer";
import { useGlassResample } from "./hooks/useGlassResample";
import { useEasterEggs } from "./hooks/useEasterEggs";
import { applyGlassPresetGlobal } from "./lib/glassPresets";
import { ME } from "./data/hireMe";

export default function App() {
  const mixer = useResearchMixer();
  const eggs = useEasterEggs();
  // Which selector step is showing (0=Mood … 3=Vibe). Progressive reveal.
  const [step, setStep] = useState(0);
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
        <Header onLogoClick={eggs.onLogoClick} />

        <JobAppBanner onWhyHireMe={() => eggs.openHireMe(false)} />

        <SignatureMixes
          current={mixer.selection}
          onPick={(sel) => {
            mixer.applyPreset(sel);
            setStep(3); // ordering a special fills every step
          }}
        />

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
              step={step}
              setStep={setStep}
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
          <p className="app__footer-lead">
            🍸 <strong>Research Mixer</strong> — a vibe-coded job application for{" "}
            <a href={ME.learners} target="_blank" rel="noopener noreferrer">
              Learners
            </a>{" "}
            by{" "}
            <a href={ME.site} target="_blank" rel="noopener noreferrer">
              {ME.name}
            </a>
            .
          </p>
          <p className="app__footer-sub">
            {ME.location} · Available now ·{" "}
            <button type="button" className="linkish" onClick={() => eggs.openHireMe(false)}>
              why hire me?
            </button>{" "}
            · there are easter eggs — go find them.
          </p>
        </footer>
      </div>

      <HireMe open={eggs.hireMeOpen} konami={eggs.konamiHit} onClose={eggs.closeHireMe} />
    </div>
  );
}
