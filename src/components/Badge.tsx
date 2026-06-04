import type React from "react";
import { MOOD_BY_ID } from "../data/moods";
import { VIBE_BY_ID } from "../data/vibes";
import type { ConversationCard } from "../lib/types";
import { GlassSurface } from "./glass/GlassSurface";

interface BadgeProps {
  card: ConversationCard;
}

/**
 * The shareable "Ask me about..." event badge — now a glass surface.
 * The lanyard strip and notch live in the children layer (above the WebGL canvas).
 */
export function Badge({ card }: BadgeProps) {
  const mood = MOOD_BY_ID[card.selection.moodId];
  const vibe = VIBE_BY_ID[card.selection.vibeId];
  const topic = card.badge.replace(/^Ask me about\s*/i, "");

  return (
    <GlassSurface
      type="rounded"
      borderRadius={16}
      tintOpacity={0.08}
      className="badge"
      webgl={false}
      style={{ ["--vibe-accent" as string]: vibe.accent } as React.CSSProperties}
    >
      <div
        role="img"
        aria-label={`Event badge: ${card.badge}`}
        style={{ width: "100%" }}
      >
        {/* Lanyard top strip — must be in children layer (above glass canvas) */}
        <span className="badge__strip" aria-hidden="true" />
        <span className="badge__notch" aria-hidden="true" />
        <span className="badge__kicker">Ask me about</span>
        <span className="badge__topic">
          <span className="badge__emoji" aria-hidden="true">
            {mood.emoji}
          </span>
          {topic}
        </span>
        <span className="badge__brand">Research Mixer · {mood.label}</span>
      </div>
    </GlassSurface>
  );
}
