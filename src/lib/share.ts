import type { ConversationCard } from "./types";

/** Render a card as shareable plain text (for clipboard / native share). */
export function cardToText(card: ConversationCard): string {
  return [
    `🍸 ${card.title}`,
    "",
    `💬 Starter: ${card.conversationStarter}`,
    `↪️  Follow-up: ${card.followUp}`,
    `🔎 ${card.findSomeoneWho}`,
    `🎫 Badge: ${card.badge}`,
    "",
    `Best used for: ${card.bestUsedFor}`,
    "",
    "— Mixed with Research Mixer",
  ].join("\n");
}

/**
 * Copy text to the clipboard, with a legacy fallback for non-secure contexts.
 * Returns true on success.
 */
export async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    /* fall through to legacy path */
  }
  try {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.focus();
    ta.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(ta);
    return ok;
  } catch {
    return false;
  }
}

/** Use the Web Share API when available; falls back to clipboard copy. */
export async function shareCard(card: ConversationCard): Promise<"shared" | "copied" | "failed"> {
  const text = cardToText(card);
  if (navigator.share) {
    try {
      await navigator.share({ title: card.title, text });
      return "shared";
    } catch (err) {
      // User cancelled the share sheet — not an error worth surfacing.
      if (err instanceof DOMException && err.name === "AbortError") return "failed";
    }
  }
  return (await copyText(text)) ? "copied" : "failed";
}
