import React, { useEffect, useRef, useState } from "react";
import { Badge } from "./Badge";
import { GlassSurface } from "./glass/GlassSurface";
import { GlassButton } from "./glass/GlassButton";
import { MOOD_BY_ID } from "../data/moods";
import { GOAL_BY_ID } from "../data/goals";
import { SETTING_BY_ID } from "../data/settings";
import { VIBE_BY_ID } from "../data/vibes";
import type { ConversationCard } from "../lib/types";
import { copyText, cardToText, shareCard } from "../lib/share";

interface ResultCardProps {
  card: ConversationCard | null;
  isMixing: boolean;
  isSaved: boolean;
  onSave: () => void;
  onRemix: () => void;
}

type Toast = { msg: string } | null;

/** A single labelled line on the card. */
function CardLine({
  icon,
  label,
  children,
}: {
  icon: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="card-line">
      <span className="card-line__icon" aria-hidden="true">
        {icon}
      </span>
      <div>
        <span className="card-line__label">{label}</span>
        <p className="card-line__value">{children}</p>
      </div>
    </div>
  );
}

/** Placeholder shown before the first mix, with a faux shuffle deck. */
function EmptyDeck({ isMixing }: { isMixing: boolean }) {
  return (
    <div className={`deck${isMixing ? " deck--mixing" : ""}`} aria-hidden="true">
      <span className="deck__card deck__card--3" />
      <span className="deck__card deck__card--2" />
      <span className="deck__card deck__card--1">
        <span className="deck__face">🍸</span>
      </span>
    </div>
  );
}

export function ResultCard({ card, isMixing, isSaved, onSave, onRemix }: ResultCardProps) {
  const [toast, setToast] = useState<Toast>(null);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(toastTimer.current), []);

  const flash = (msg: string) => {
    setToast({ msg });
    window.clearTimeout(toastTimer.current);
    toastTimer.current = window.setTimeout(() => setToast(null), 2200);
  };

  if (!card) {
    return (
      <div className="result result--empty">
        <EmptyDeck isMixing={isMixing} />
        <h2 className="result__empty-title">Your card is waiting</h2>
        <p className="result__empty-copy">
          Mix a mood, a goal, a setting and a vibe, then hit{" "}
          <strong>Mix my card</strong> to draw a conversation starter and a
          shareable badge.
        </p>
      </div>
    );
  }

  const mood = MOOD_BY_ID[card.selection.moodId];
  const goal = GOAL_BY_ID[card.selection.goalId];
  const setting = SETTING_BY_ID[card.selection.settingId];
  const vibe = VIBE_BY_ID[card.selection.vibeId];

  const onCopy = async () => {
    flash(
      (await copyText(cardToText(card)))
        ? "Card copied to clipboard"
        : "Couldn't copy — try again",
    );
  };
  const onShare = async () => {
    const res = await shareCard(card);
    if (res === "shared") flash("Shared!");
    else if (res === "copied") flash("Card copied to clipboard");
    else flash("Sharing unavailable");
  };

  return (
    <div
      className={`result${isMixing ? " result--mixing" : ""}`}
      style={{ ["--vibe-accent" as string]: vibe.accent }}
    >
      {/* Task 11 — conversation card as glass surface */}
      <GlassSurface
        key={card.id}
        type="rounded"
        borderRadius={22}
        tintOpacity={0.07}
        className="conversation-card"
        webgl={false}
      >
        <article aria-live="polite">
          {/* Liquid "pour" wash that rises and clears when a card is drawn */}
          <span className="pour-overlay" aria-hidden="true" />
          <header className="conversation-card__head">
            <div className="conversation-card__tags">
              <span className="tag">
                {mood.emoji} {mood.label}
              </span>
              <span className="tag">
                {goal.emoji} {goal.label}
              </span>
              <span className="tag">
                {setting.emoji} {setting.label}
              </span>
              <span className="tag tag--vibe">
                {vibe.emoji} {vibe.label}
              </span>
            </div>
            <h2 className="conversation-card__title">{card.title}</h2>
          </header>

          <div className="conversation-card__body">
            <CardLine icon="💬" label="Conversation starter">
              {card.conversationStarter}
            </CardLine>
            <CardLine icon="↪️" label="Follow-up question">
              {card.followUp}
            </CardLine>
            <CardLine icon="🔎" label="Find someone who…">
              {card.findSomeoneWho}
            </CardLine>
            <CardLine icon="📍" label="Best used for">
              {card.bestUsedFor}
            </CardLine>
          </div>

          <div className="conversation-card__badge">
            <Badge card={card} />
          </div>
        </article>
      </GlassSurface>

      {/* Task 12 — action buttons as glass pills */}
      <div className="result__actions">
        <GlassButton
          type="pill"
          size={14}
          tintOpacity={0.08}
          text="📋 Copy card"
          ariaLabel="Copy card to clipboard"
          onClick={onCopy}
        />
        <GlassButton
          type="pill"
          size={14}
          tintOpacity={0.08}
          text={isMixing ? "🍸 Remixing…" : "🍸 Remix"}
          ariaLabel="Remix — draw a fresh card from the same ingredients"
          disabled={isMixing}
          onClick={onRemix}
        />
        <GlassButton
          type="pill"
          size={14}
          tintOpacity={0.08}
          text="📤 Share"
          ariaLabel="Share this card"
          onClick={onShare}
        />
        <GlassButton
          type="pill"
          size={14}
          tintOpacity={isSaved ? 0.12 : 0.08}
          text={isSaved ? "✓ Saved" : "🔖 Save for later"}
          ariaLabel={isSaved ? "Card saved" : "Save card for later"}
          disabled={isSaved}
          onClick={onSave}
        />
      </div>

      <div className="toast-zone" aria-live="polite" role="status">
        {toast && <span className="toast">{toast.msg}</span>}
      </div>
    </div>
  );
}
