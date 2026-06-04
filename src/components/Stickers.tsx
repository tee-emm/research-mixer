/**
 * Decorative sticker elements matching joinlearners.com's playful style:
 * bold smiley faces with thick black outlines, scattered around the masthead.
 * All aria-hidden — purely decorative.
 */
import type React from "react";

interface FaceProps {
  size: number;
  fill: string;
  style?: React.CSSProperties;
  delay?: number;
  speed?: number;
}

/** A Learners-style smiley sticker — circle with black outline and simple face. */
function SmileyFace({ size, fill, style, delay = 0, speed = 5 }: FaceProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="sticker-face"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${speed}s`,
        ...style,
      }}
    >
      <circle cx="50" cy="50" r="45" fill={fill} stroke="#0d0c0b" strokeWidth="7" />
      {/* Eyes */}
      <circle cx="36" cy="42" r="6.5" fill="#0d0c0b" />
      <circle cx="64" cy="42" r="6.5" fill="#0d0c0b" />
      {/* Smile */}
      <path
        d="M 30 60 Q 50 78 70 60"
        stroke="#0d0c0b"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** Winking variant — one eye is a curved line */
function WinkFace({ size, fill, style, delay = 0, speed = 5 }: FaceProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="sticker-face"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${speed}s`,
        ...style,
      }}
    >
      <circle cx="50" cy="50" r="45" fill={fill} stroke="#0d0c0b" strokeWidth="7" />
      {/* Normal eye left */}
      <circle cx="36" cy="42" r="6.5" fill="#0d0c0b" />
      {/* Wink right */}
      <path
        d="M 57 39 Q 64 35 71 39"
        stroke="#0d0c0b"
        strokeWidth="5"
        fill="none"
        strokeLinecap="round"
      />
      {/* Smile */}
      <path
        d="M 30 62 Q 50 78 70 62"
        stroke="#0d0c0b"
        strokeWidth="6"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

/** A chunky star burst sticker */
function StarBurst({ size, fill, style, delay = 0, speed = 6 }: FaceProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      className="sticker-face"
      style={{
        animationDelay: `${delay}s`,
        animationDuration: `${speed}s`,
        ...style,
      }}
    >
      <path
        d="M50 5 L61 36 L94 36 L68 57 L79 88 L50 69 L21 88 L32 57 L6 36 L39 36 Z"
        fill={fill}
        stroke="#0d0c0b"
        strokeWidth="5"
        strokeLinejoin="round"
      />
    </svg>
  );
}

/** The cluster of stickers that lives in the masthead. */
export function MastheadStickers() {
  return (
    <div className="masthead-stickers" aria-hidden="true">
      {/* Large lime smiley — top left */}
      <SmileyFace
        size={80}
        fill="#c8f036"
        delay={0}
        speed={5.2}
        style={{ transform: "rotate(-18deg)" }}
      />
      {/* Pink wink — top right */}
      <WinkFace
        size={58}
        fill="#f4a0a0"
        delay={1.4}
        speed={4.8}
        style={{ transform: "rotate(14deg)" }}
      />
      {/* Cyan smiley — bottom right accent */}
      <SmileyFace
        size={44}
        fill="#85d9e8"
        delay={0.7}
        speed={5.8}
        style={{ transform: "rotate(6deg)" }}
      />
      {/* Star burst — bottom left accent */}
      <StarBurst
        size={36}
        fill="#f5b07a"
        delay={2.1}
        speed={6.2}
        style={{ transform: "rotate(-8deg)" }}
      />
    </div>
  );
}

/** A single sticker that can be placed anywhere on the page */
export function Sticker({
  variant = "smiley",
  fill = "#c8f036",
  size = 48,
  style,
  delay = 0,
}: {
  variant?: "smiley" | "wink" | "star";
  fill?: string;
  size?: number;
  style?: React.CSSProperties;
  delay?: number;
}) {
  const props = { size, fill, style, delay, speed: 5 };
  if (variant === "wink") return <WinkFace {...props} />;
  if (variant === "star") return <StarBurst {...props} />;
  return <SmileyFace {...props} />;
}
