/**
 * Tiny seeded PRNG (mulberry32) so "re-mix" can produce a stable-but-fresh
 * variant from a seed instead of pure Math.random(). Keeping this isolated
 * makes the generator deterministic and unit-testable.
 */
export function mulberry32(seed: number): () => number {
  let a = seed >>> 0;
  return function () {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Pick an item from `list` using a 0..1 random value. */
export function pick<T>(list: readonly T[], rand: number): T {
  return list[Math.floor(rand * list.length) % list.length];
}

/** Build a 32-bit seed from a string (e.g. the mix key) plus a nonce. */
export function seedFrom(text: string, nonce = 0): number {
  let h = 2166136261 ^ nonce;
  for (let i = 0; i < text.length; i++) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}
